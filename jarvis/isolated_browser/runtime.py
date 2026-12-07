"""Pinned, disposable Chromium sessions for the isolated browser."""

from __future__ import annotations

import hashlib
import json
import os
import stat
import tempfile
from contextlib import AbstractContextManager
from importlib.metadata import PackageNotFoundError, version
from pathlib import Path
from typing import Any

from .network import UnsafeDestinationError, validate_destination

PINNED_PLAYWRIGHT_VERSION = "1.65.3"
MANIFEST_NAME = "browser-integrity.json"
CHROMIUM_ARGS = (
    "--password-store=basic",
    "--use-mock-keychain",
)


class BrowserNotInstalledError(RuntimeError):
    """Setup the optional browser before trying to launch it."""


class BrowserIntegrityError(RuntimeError):
    """The installed browser does not match its saved integrity record."""


def browser_data_dir() -> Path:
    override = os.environ.get("JARVIS_BROWSER_DATA_DIR")
    if override:
        return Path(override).expanduser().resolve()
    data_home = Path(
        os.environ.get("XDG_DATA_HOME", Path.home() / ".local" / "share")
    ).expanduser()
    return (data_home / "jarvis" / "isolated-browser").resolve()


def _private_directory(path: Path) -> Path:
    path.mkdir(mode=0o700, parents=True, exist_ok=True)
    if os.name == "posix":
        path.chmod(0o700)
    return path


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _load_installation(data_dir: Path) -> tuple[Path, dict[str, Any]]:
    manifest_path = data_dir / MANIFEST_NAME
    try:
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    except FileNotFoundError as exc:
        raise BrowserNotInstalledError(
            "The isolated browser is not installed. Run "
            "`.venv/bin/python -m jarvis.isolated_browser.install`."
        ) from exc
    except (OSError, json.JSONDecodeError) as exc:
        raise BrowserIntegrityError(
            f"Cannot read the browser integrity record at {manifest_path}."
        ) from exc

    if not isinstance(manifest, dict):
        raise BrowserIntegrityError("The browser integrity record is malformed.")
    if manifest.get("playwright_version") != PINNED_PLAYWRIGHT_VERSION:
        raise BrowserIntegrityError(
            "The browser integrity record has an unexpected Playwright version."
        )
    try:
        installed_version = version("playwright")
    except PackageNotFoundError as exc:
        raise BrowserNotInstalledError(
            "Install the optional isolated-browser dependency first."
        ) from exc
    if installed_version != PINNED_PLAYWRIGHT_VERSION:
        raise BrowserIntegrityError(
            f"Expected Playwright {PINNED_PLAYWRIGHT_VERSION}, found {installed_version}."
        )

    relative = manifest.get("executable")
    if not isinstance(relative, str) or not relative:
        raise BrowserIntegrityError("The browser executable path is missing.")
    executable = (data_dir / relative).resolve()
    browsers_root = (data_dir / "browsers").resolve()
    if not executable.is_relative_to(browsers_root) or not executable.is_file():
        raise BrowserIntegrityError(
            "The recorded browser executable is missing or outside its install folder."
        )
    expected_hash = manifest.get("sha256")
    if not isinstance(expected_hash, str) or sha256_file(executable) != expected_hash:
        raise BrowserIntegrityError(
            "The Chromium executable changed after setup; refusing to launch it."
        )
    return executable, manifest


def browser_process_environment(data_dir: Path, task_home: Path) -> dict[str, str]:
    """Return a minimal environment for Chromium with a per-task home."""
    home = _private_directory(task_home)
    config = _private_directory(home / ".config")
    cache = _private_directory(home / ".cache")
    data = _private_directory(home / ".local" / "share")
    temp = _private_directory(home / "tmp")
    return {
        "PATH": os.defpath,
        "HOME": str(home),
        "XDG_CONFIG_HOME": str(config),
        "XDG_CACHE_HOME": str(cache),
        "XDG_DATA_HOME": str(data),
        "TMPDIR": str(temp),
        "PLAYWRIGHT_BROWSERS_PATH": str(data_dir / "browsers"),
        "LANG": "C.UTF-8",
        "LC_ALL": "C.UTF-8",
    }


def _launch_chromium(browser_type, executable: Path, data_dir: Path, task_home: Path):
    environment = browser_process_environment(data_dir, task_home)
    return browser_type.launch(
        executable_path=str(executable),
        headless=True,
        chromium_sandbox=True,
        args=list(CHROMIUM_ARGS),
        env=environment,
    )


def _new_task_context(browser):
    return browser.new_context(
        service_workers="block",
        accept_downloads=False,
    )


def _guard_browser_request(route) -> None:
    try:
        validate_destination(route.request.url)
    except UnsafeDestinationError:
        route.abort("blockedbyclient")
    else:
        route.continue_()


def _block_websocket(route) -> None:
    route.close(code=1008, reason="WebSocket traffic is disabled.")


def _configure_network_guard(context) -> None:
    context.route("**/*", _guard_browser_request)
    context.route_web_socket("**/*", _block_websocket)


class BrowserTask(AbstractContextManager):
    """One disposable browser process, context, and task-local home directory."""

    def __init__(self, data_dir: Path) -> None:
        self.data_dir = data_dir
        self.executable: Path | None = None
        self.manifest: dict[str, Any] | None = None
        self._home_context: tempfile.TemporaryDirectory | None = None
        self.home: Path | None = None
        self.playwright = None
        self.browser = None
        self.context = None
        self.page = None

    def __enter__(self) -> "BrowserTask":
        self.executable, self.manifest = _load_installation(self.data_dir)
        self._home_context = tempfile.TemporaryDirectory(
            prefix="jv-"
        )
        task_home = Path(self._home_context.name)
        self.home = task_home
        if os.name == "posix":
            task_home.chmod(0o700)
        try:
            from playwright.sync_api import sync_playwright
        except ImportError as exc:
            self._home_context.cleanup()
            self._home_context = None
            raise BrowserNotInstalledError(
                "Install the optional isolated-browser dependency first."
            ) from exc

        try:
            self.playwright = sync_playwright().start()
            self.browser = _launch_chromium(
                self.playwright.chromium,
                self.executable,
                self.data_dir,
                task_home,
            )
            self.context = _new_task_context(self.browser)
            _configure_network_guard(self.context)
            self.page = self.context.new_page()
        except Exception:
            self.close()
            raise
        return self

    def close(self) -> None:
        try:
            if self.context is not None:
                self.context.close()
        finally:
            try:
                if self.browser is not None:
                    self.browser.close()
            finally:
                try:
                    if self.playwright is not None:
                        self.playwright.stop()
                finally:
                    if self._home_context is not None:
                        self._home_context.cleanup()
                    self.context = None
                    self.browser = None
                    self.playwright = None
                    self._home_context = None

    def __exit__(self, exc_type, exc_value, traceback) -> bool:
        self.close()
        return False


class IsolatedBrowser:
    """Factory for independent browser tasks; it retains no task state."""

    def __init__(self, data_dir: Path | None = None) -> None:
        self.data_dir = (data_dir or browser_data_dir()).resolve()

    def new_task(self) -> BrowserTask:
        return BrowserTask(self.data_dir)


def write_integrity_manifest(data_dir: Path, executable: Path) -> dict[str, str]:
    data_dir = data_dir.resolve()
    executable = executable.resolve()
    browsers_root = (data_dir / "browsers").resolve()
    if not executable.is_relative_to(browsers_root) or not executable.is_file():
        raise BrowserIntegrityError(
            "Playwright's executable is missing or outside the isolated browser folder."
        )
    manifest = {
        "playwright_version": PINNED_PLAYWRIGHT_VERSION,
        "executable": executable.relative_to(data_dir).as_posix(),
        "sha256": sha256_file(executable),
    }
    manifest_path = data_dir / MANIFEST_NAME
    temporary = manifest_path.with_suffix(".tmp")
    temporary.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    if os.name == "posix":
        temporary.chmod(stat.S_IRUSR | stat.S_IWUSR)
    temporary.replace(manifest_path)
    return manifest

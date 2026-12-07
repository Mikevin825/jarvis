"""Explicit, one-time installation for JARVIS's isolated Chromium."""

from __future__ import annotations

import os
import subprocess
import sys
from importlib.metadata import PackageNotFoundError, version
from pathlib import Path

from .runtime import (
    BrowserIntegrityError,
    MANIFEST_NAME,
    PINNED_PLAYWRIGHT_VERSION,
    _load_installation,
    _private_directory,
    browser_data_dir,
    write_integrity_manifest,
)


def install_browser(data_dir: Path | None = None) -> dict[str, str]:
    target = (data_dir or browser_data_dir()).resolve()
    _private_directory(target)
    browsers = _private_directory(target / "browsers")
    manifest_path = target / MANIFEST_NAME
    if manifest_path.exists():
        _, manifest = _load_installation(target)
        print(
            "The pinned isolated Chromium is already installed and its SHA-256 is valid."
        )
        return manifest

    try:
        installed_version = version("playwright")
    except PackageNotFoundError as exc:
        raise RuntimeError(
            "Install the optional dependency first with "
            "`.venv/bin/pip install -e '.[isolated-browser]'`."
        ) from exc
    if installed_version != PINNED_PLAYWRIGHT_VERSION:
        raise RuntimeError(
            f"This installer requires Playwright {PINNED_PLAYWRIGHT_VERSION}; "
            f"found {installed_version}."
        )

    environment = os.environ.copy()
    environment["PLAYWRIGHT_BROWSERS_PATH"] = str(browsers)
    result = subprocess.run(
        [
            sys.executable,
            "-m",
            "playwright",
            "install",
            "--no-shell",
            "chromium",
        ],
        env=environment,
        check=False,
    )
    if result.returncode:
        raise RuntimeError(
            f"Playwright Chromium installation failed with exit code {result.returncode}."
        )

    environment["JARVIS_BROWSER_DATA_DIR"] = str(target)
    probe = subprocess.run(
        [
            sys.executable,
            "-c",
            "from pathlib import Path; from playwright.sync_api import sync_playwright; "
            "p=sync_playwright().start(); print(Path(p.chromium.executable_path).resolve()); p.stop()",
        ],
        env=environment,
        capture_output=True,
        text=True,
        check=False,
    )
    if probe.returncode:
        raise RuntimeError(
            "Chromium installed, but Playwright could not locate its executable: "
            + (probe.stderr.strip() or probe.stdout.strip())
        )
    executable = Path(probe.stdout.strip().splitlines()[-1])
    return write_integrity_manifest(target, executable)


def main() -> int:
    try:
        manifest = install_browser()
    except (BrowserIntegrityError, OSError, RuntimeError) as exc:
        print(f"Isolated browser setup failed: {exc}", file=sys.stderr)
        return 1
    print(
        "JARVIS isolated Chromium is ready.\n"
        f"  Playwright: {manifest['playwright_version']}\n"
        f"  SHA-256:    {manifest['sha256']}\n"
        f"  Data:       {browser_data_dir()}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

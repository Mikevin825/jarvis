from __future__ import annotations

import os
from pathlib import Path

import pytest

from jarvis.isolated_browser import install, runtime


def test_integrity_manifest_detects_executable_changes(tmp_path, monkeypatch):
    data_dir = tmp_path / "isolated-browser"
    executable = data_dir / "browsers" / "chromium" / "chrome"
    executable.parent.mkdir(parents=True)
    executable.write_bytes(b"pinned browser binary")
    monkeypatch.setattr(
        runtime, "version", lambda package: runtime.PINNED_PLAYWRIGHT_VERSION
    )

    manifest = runtime.write_integrity_manifest(data_dir, executable)
    resolved, loaded = runtime._load_installation(data_dir)
    assert resolved == executable.resolve()
    assert loaded == manifest

    executable.write_bytes(b"changed browser binary")
    with pytest.raises(runtime.BrowserIntegrityError, match="changed"):
        runtime._load_installation(data_dir)


def test_launch_uses_sandbox_and_task_scoped_environment(tmp_path, monkeypatch):
    class FakeBrowserType:
        def launch(self, **options):
            self.options = options
            return object()

    monkeypatch.setenv("GEMINI_API_KEY", "must-not-be-forwarded")
    fake = FakeBrowserType()
    task_home = tmp_path / "task-home"
    runtime._launch_chromium(
        fake, tmp_path / "chromium", tmp_path / "browser-data", task_home
    )

    assert fake.options["headless"] is True
    assert fake.options["chromium_sandbox"] is True
    assert fake.options["env"]["HOME"] == str(task_home)
    assert fake.options["env"]["TMPDIR"] == str(task_home / "tmp")
    assert "GEMINI_API_KEY" not in fake.options["env"]
    assert "--password-store=basic" in fake.options["args"]
    assert "--use-mock-keychain" in fake.options["args"]


def test_task_context_blocks_service_workers_and_downloads():
    class FakeBrowser:
        def new_context(self, **options):
            self.options = options
            return object()

    browser = FakeBrowser()
    runtime._new_task_context(browser)
    assert browser.options == {
        "service_workers": "block",
        "accept_downloads": False,
    }


def test_installer_skips_unused_headless_shell(tmp_path, monkeypatch):
    executable = tmp_path / "browsers" / "chromium" / "chrome"
    executable.parent.mkdir(parents=True)
    executable.write_bytes(b"pinned browser binary")
    calls = []

    class Result:
        returncode = 0
        stdout = str(executable)
        stderr = ""

    monkeypatch.setattr(
        install, "version", lambda package: runtime.PINNED_PLAYWRIGHT_VERSION
    )
    monkeypatch.setattr(
        install.subprocess,
        "run",
        lambda command, **kwargs: calls.append(command) or Result(),
    )

    install.install_browser(tmp_path)

    assert "--no-shell" in calls[0]
    assert "chromium" in calls[0]


def test_runtime_contains_no_unsafe_launch_modes():
    source_files = (
        Path(runtime.__file__),
        Path(runtime.__file__).with_name("install.py"),
    )
    source = "\n".join(path.read_text(encoding="utf-8") for path in source_files)
    forbidden = (
        "--no-sandbox",
        "--ignore-certificate-errors",
        "--user-data-dir",
        "user_data_dir",
        "ignore_https_errors",
        "ignoreHTTPSErrors",
        "launch_persistent_context",
        "channel=",
    )
    assert not [item for item in forbidden if item.lower() in source.lower()]


def test_installed_browser_smoke_about_blank():
    if os.environ.get("JARVIS_RUN_BROWSER_SMOKE") != "1":
        pytest.skip("Set JARVIS_RUN_BROWSER_SMOKE=1 to run the browser smoke test.")
    try:
        runtime._load_installation(runtime.browser_data_dir())
    except runtime.BrowserNotInstalledError:
        pytest.skip("Run the explicit isolated-browser setup command first.")

    with runtime.IsolatedBrowser().new_task() as first:
        first.page.goto("about:blank")
        assert first.page.url == "about:blank"
        assert first.context.cookies() == []
        first_home = first.home
        assert first_home is not None and first_home.is_dir()
        first_page = first.page
        assert first.page.title() == ""

    assert not first_home.exists()
    assert first_page.is_closed()

    with runtime.IsolatedBrowser().new_task() as second:
        assert second.home != first_home
        assert second.page.url == "about:blank"
        assert second.context.cookies() == []

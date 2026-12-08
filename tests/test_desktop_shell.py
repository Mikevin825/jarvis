from __future__ import annotations

import sys
from types import SimpleNamespace

from desktop_app.shell import (
    DesktopCompanion,
    _desktop_url,
    _open_native_window,
    _read_token,
)
from mobile_server import Handler


def test_desktop_window_uses_native_webview_without_browser_chrome(monkeypatch):
    calls = []
    visibility = []
    evaluations = []

    class LoadedEvent:
        def __iadd__(self, callback):
            self.callback = callback
            return self

    companion_window = SimpleNamespace(
        events=SimpleNamespace(loaded=LoadedEvent()),
        evaluate_js=lambda script: evaluations.append(script),
        show=lambda: visibility.append("show"),
        hide=lambda: visibility.append("hide"),
    )

    def create_window(*args, **kwargs):
        calls.append(("window", args, kwargs))
        return companion_window if args[0] == "JARVIS companion" else SimpleNamespace()

    webview = SimpleNamespace(
        create_window=create_window,
        start=lambda **kwargs: calls.append(("start", kwargs)),
    )
    monkeypatch.setitem(sys.modules, "webview", webview)

    _open_native_window(_desktop_url("desktop-secret"))

    assert calls[0][0] == "window"
    assert calls[0][1] == (
        "JARVIS",
        _desktop_url("desktop-secret"),
    )
    assert calls[0][2]["min_size"] == (960, 640)
    companion_api = calls[0][2]["js_api"]
    assert isinstance(companion_api, DesktopCompanion)
    assert calls[1][1] == ("JARVIS companion", "http://localhost:8794/companion.html")
    assert calls[1][2]["frameless"] is True
    assert calls[1][2]["on_top"] is True
    assert calls[1][2]["transparent"] is True
    companion_api.set_working(True)
    assert visibility == []
    companion_api._on_loaded()
    companion_api.set_working(False)
    assert visibility == ["show", "hide"]
    assert evaluations == [
        "document.body.classList.toggle('working', true)",
        "document.body.classList.toggle('working', false)",
    ]
    assert calls[2] == ("start", {"gui": "gtk", "debug": False})


def test_desktop_reads_token_without_putting_it_in_the_url(tmp_path, monkeypatch):
    state = tmp_path / "state"
    state.mkdir()
    (state / "mobile-token.txt").write_text("local-token", encoding="utf-8")
    monkeypatch.setattr("desktop_app.shell.ROOT", tmp_path)

    assert _read_token() == "local-token"


def test_desktop_token_is_encoded_in_the_local_url_fragment():
    assert _desktop_url("a+b/c") == (
        "http://localhost:8794/desktop?desktop=1#token=a%2Bb%2Fc"
    )


def test_phone_api_still_requires_the_pairing_token(monkeypatch):
    monkeypatch.setattr("mobile_server.TOKEN", "phone-pairing-token")

    class Request:
        def __init__(self, token):
            self.headers = {"X-Jarvis-Token": token}

    assert not Handler._authed(Request(""))
    assert Handler._authed(Request("phone-pairing-token"))

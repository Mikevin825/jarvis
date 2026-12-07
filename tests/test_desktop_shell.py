from __future__ import annotations

import sys
from types import SimpleNamespace

from desktop_app.shell import _desktop_url, _open_native_window, _read_token
from mobile_server import Handler


def test_desktop_window_uses_native_webview_without_browser_chrome(monkeypatch):
    calls = []
    webview = SimpleNamespace(
        create_window=lambda *args, **kwargs: calls.append(("window", args, kwargs)),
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
    assert calls[1] == ("start", {"gui": "gtk", "debug": False})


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

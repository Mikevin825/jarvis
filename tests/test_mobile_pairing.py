import base64
import io
import json

import mobile_server
from mobile_server import Handler


class FakeRequest:
    def __init__(self, path, headers=None, body=None):
        self.path = path
        self.headers = headers or {}
        self.client_address = ("127.0.0.1", 1234)
        self.rfile = io.BytesIO(body or b"")
        self.response = None

    def _json(self, payload, status=200):
        self.response = (payload, status)

    def _authed(self):
        return Handler._authed(self)

    def _body(self):
        return Handler._body(self)


def test_pairing_codes_are_single_use_and_expire(monkeypatch):
    clock = [100.0]
    monkeypatch.setattr(mobile_server.time, "monotonic", lambda: clock[0])
    mobile_server.PAIRING_CODES.clear()

    code = mobile_server._issue_pairing_code()
    assert mobile_server._consume_pairing_code(code)
    assert not mobile_server._consume_pairing_code(code)

    expired = mobile_server._issue_pairing_code()
    clock[0] += mobile_server.PAIRING_CODE_TTL + 1
    assert not mobile_server._consume_pairing_code(expired)


def test_pairing_exchange_returns_token_once(monkeypatch):
    monkeypatch.setattr(mobile_server, "TOKEN", "phone-session-token")
    code = mobile_server._issue_pairing_code()
    request = FakeRequest(
        "/api/pairing/exchange",
        headers={"Content-Length": str(len(json.dumps({"code": code})))},
        body=json.dumps({"code": code}).encode(),
    )

    Handler.do_POST(request)
    assert request.response == ({"token": "phone-session-token"}, 200)

    Handler.do_POST(request)
    assert request.response == (
        {"error": "pairing code is invalid or expired"},
        401,
    )


def test_pairing_qr_requires_auth_and_contains_a_scannable_svg(monkeypatch):
    monkeypatch.setattr(mobile_server, "TOKEN", "desktop-session-token")
    monkeypatch.setattr(mobile_server, "_lan_ip", lambda: "192.168.1.20")
    request = FakeRequest(
        "/api/pairing/start",
        headers={"X-Jarvis-Token": "desktop-session-token"},
    )

    Handler.do_POST(request)
    payload, status = request.response
    assert status == 200
    assert payload["pair_url"].startswith("http://192.168.1.20:8794/pair?code=")
    svg = base64.b64decode(payload["qr_data_url"].split(",", 1)[1])
    assert b"<svg" in svg

    unauthenticated = FakeRequest("/api/pairing/start")
    Handler.do_POST(unauthenticated)
    assert unauthenticated.response == ({"error": "unauthorised"}, 401)

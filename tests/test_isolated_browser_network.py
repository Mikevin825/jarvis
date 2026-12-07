from __future__ import annotations

import ipaddress
import socket

import pytest

from jarvis.isolated_browser import network, runtime


def _answers(*addresses):
    results = []
    for raw in addresses:
        address = ipaddress.ip_address(raw)
        family = socket.AF_INET6 if address.version == 6 else socket.AF_INET
        sockaddr = (raw, 443, 0, 0) if family == socket.AF_INET6 else (raw, 443)
        results.append((family, socket.SOCK_STREAM, 6, "", sockaddr))
    return results


def test_public_dns_answers_are_allowed():
    seen = []

    def resolver(host, port, *, type):
        seen.append((host, port, type))
        return _answers("8.8.8.8", "2606:4700:4700::1111")

    network.validate_destination("https://research.example/path", resolver)
    assert seen == [("research.example", 443, socket.SOCK_STREAM)]


@pytest.mark.parametrize(
    "url",
    [
        "http://127.0.0.1/",
        "http://192.168.1.1/",
        "http://169.254.169.254/",
        "http://[::1]/",
        "http://[fe80::1]/",
        "http://127.0.0.1./",
        "http://127.0.0.1\u3002/",
        "http://2130706433/",
        "http://0177.0.0.1/",
    ],
)
def test_private_and_nonstandard_ip_literals_are_blocked(url):
    with pytest.raises(network.UnsafeDestinationError):
        network.validate_destination(url)


def test_mixed_dns_answers_are_blocked():
    def resolver(host, port, *, type):
        return _answers("8.8.8.8", "10.0.0.7")

    with pytest.raises(network.UnsafeDestinationError, match="Every"):
        network.validate_destination("https://mixed.example/", resolver)


def test_unresolved_or_empty_dns_answers_are_blocked():
    def unresolved(host, port, *, type):
        raise socket.gaierror("not found")

    def empty(host, port, *, type):
        return []

    for resolver in (unresolved, empty):
        with pytest.raises(network.UnsafeDestinationError):
            network.validate_destination("https://missing.example/", resolver)


@pytest.mark.parametrize(
    "url",
    [
        "file:///etc/passwd",
        "ftp://public.example/file",
        "https://user:password@public.example/",
        "https://public.example:0/",
        "https://[v1.invalid]/",
    ],
)
def test_unsupported_or_ambiguous_destinations_are_blocked(url):
    with pytest.raises(network.UnsafeDestinationError):
        network.validate_destination(url)


def test_about_blank_is_the_only_non_http_destination_allowed():
    network.validate_destination("about:blank")
    with pytest.raises(network.UnsafeDestinationError):
        network.validate_destination("about:blank#fragment")


def test_request_route_aborts_rejected_urls_and_continues_validated_urls(monkeypatch):
    class FakeRequest:
        def __init__(self, url):
            self.url = url

    class FakeRoute:
        def __init__(self, url):
            self.request = FakeRequest(url)
            self.action = None

        def abort(self, reason):
            self.action = ("abort", reason)

        def continue_(self):
            self.action = ("continue",)

    def validate(url):
        if url.endswith("/private"):
            raise network.UnsafeDestinationError("blocked")

    monkeypatch.setattr(runtime, "validate_destination", validate)
    rejected = FakeRoute("https://example.test/private")
    accepted = FakeRoute("https://example.test/public")
    runtime._guard_browser_request(rejected)
    runtime._guard_browser_request(accepted)
    assert rejected.action == ("abort", "blockedbyclient")
    assert accepted.action == ("continue",)


def test_network_guard_registers_http_and_websocket_interceptors():
    class FakeContext:
        def __init__(self):
            self.http_route = None
            self.websocket_route = None

        def route(self, pattern, handler):
            self.http_route = (pattern, handler)

        def route_web_socket(self, pattern, handler):
            self.websocket_route = (pattern, handler)

    class FakeWebSocketRoute:
        def __init__(self):
            self.closed = None

        def close(self, *, code, reason):
            self.closed = (code, reason)

    context = FakeContext()
    runtime._configure_network_guard(context)
    assert context.http_route[0] == "**/*"
    assert context.websocket_route[0] == "**/*"

    websocket = FakeWebSocketRoute()
    context.websocket_route[1](websocket)
    assert websocket.closed[0] == 1008

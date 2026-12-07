"""Network destination checks for the isolated browser context."""

from __future__ import annotations

import ipaddress
import re
import socket
from collections.abc import Callable
from urllib.parse import urlsplit


class UnsafeDestinationError(ValueError):
    """The destination is not an allowed public HTTP(S) endpoint."""


_NUMERIC_LABEL = re.compile(r"(?:[0-9]+|0[xX][0-9a-fA-F]+)\Z")
_DNS_LABEL = re.compile(r"[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\Z")


def _is_public(address: ipaddress.IPv4Address | ipaddress.IPv6Address) -> bool:
    if isinstance(address, ipaddress.IPv6Address) and address.ipv4_mapped:
        return _is_public(address.ipv4_mapped)
    return (
        address.is_global
        and not address.is_private
        and not address.is_loopback
        and not address.is_link_local
        and not address.is_multicast
        and not address.is_reserved
        and not address.is_unspecified
    )


def _looks_like_nonstandard_ip(host: str) -> bool:
    labels = host.split(".")
    return len(labels) <= 4 and all(_NUMERIC_LABEL.fullmatch(label) for label in labels)


def _parse_hostname(
    host: str,
) -> tuple[str, ipaddress.IPv4Address | ipaddress.IPv6Address | None]:
    if "%" in host:
        raise UnsafeDestinationError("Scoped IP addresses are not allowed.")
    if host.endswith(".."):
        raise UnsafeDestinationError("The destination hostname is invalid.")
    host = host[:-1] if host.endswith(".") else host

    try:
        address = ipaddress.ip_address(host)
    except ValueError:
        pass
    else:
        if not _is_public(address):
            raise UnsafeDestinationError("The destination IP is not public.")
        return host, address

    try:
        ascii_host = host.encode("idna").decode("ascii").lower()
    except UnicodeError as exc:
        raise UnsafeDestinationError("The destination hostname is invalid.") from exc
    if ascii_host.endswith(".."):
        raise UnsafeDestinationError("The destination hostname is invalid.")
    ascii_host = ascii_host[:-1] if ascii_host.endswith(".") else ascii_host

    try:
        address = ipaddress.ip_address(ascii_host)
    except ValueError:
        address = None
    else:
        if not _is_public(address):
            raise UnsafeDestinationError("The destination IP is not public.")
        return ascii_host, address

    if _looks_like_nonstandard_ip(ascii_host):
        raise UnsafeDestinationError("Nonstandard numeric IP addresses are not allowed.")
    labels = ascii_host.split(".")
    if (
        not ascii_host
        or len(ascii_host) > 253
        or any(len(label) > 63 or not _DNS_LABEL.fullmatch(label) for label in labels)
    ):
        raise UnsafeDestinationError("The destination hostname is invalid.")
    return ascii_host, None


def validate_destination(
    url: str,
    resolver: Callable[..., list[tuple]] | None = None,
) -> None:
    """Allow only public HTTP(S) destinations, checking every DNS answer."""
    if not isinstance(url, str) or not url or "\\" in url:
        raise UnsafeDestinationError("The destination URL is invalid.")
    if any(ord(char) < 0x20 or ord(char) == 0x7F for char in url):
        raise UnsafeDestinationError("The destination URL is invalid.")
    if url == "about:blank":
        return

    try:
        parsed = urlsplit(url)
        scheme = parsed.scheme.lower()
        hostname = parsed.hostname
        port = parsed.port
    except ValueError as exc:
        raise UnsafeDestinationError("The destination URL is invalid.") from exc
    if scheme not in {"http", "https"} or not hostname:
        raise UnsafeDestinationError("Only HTTP and HTTPS destinations are allowed.")
    if parsed.username is not None or parsed.password is not None:
        raise UnsafeDestinationError("Credentials in destination URLs are not allowed.")

    host, address = _parse_hostname(hostname)
    if parsed.netloc.startswith("[") and address is None:
        raise UnsafeDestinationError("The destination IP literal is invalid.")
    effective_port = (443 if scheme == "https" else 80) if port is None else port
    if not 1 <= effective_port <= 65535:
        raise UnsafeDestinationError("The destination port is invalid.")
    if address is not None:
        return

    resolve = resolver or socket.getaddrinfo
    try:
        results = resolve(host, effective_port, type=socket.SOCK_STREAM)
    except OSError as exc:
        raise UnsafeDestinationError("The destination hostname did not resolve safely.") from exc
    if not results:
        raise UnsafeDestinationError("The destination hostname has no addresses.")

    resolved_addresses: set[ipaddress.IPv4Address | ipaddress.IPv6Address] = set()
    try:
        for result in results:
            resolved_addresses.add(ipaddress.ip_address(result[4][0]))
    except (IndexError, TypeError, ValueError) as exc:
        raise UnsafeDestinationError("The destination returned an invalid DNS answer.") from exc
    if not resolved_addresses or any(not _is_public(item) for item in resolved_addresses):
        raise UnsafeDestinationError("Every destination address must be public.")

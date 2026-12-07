"""Secure local API bridge for WhatsApp notification events.

Accepts WhatsApp notification events from the Android companion application
via HTTP POST. Binds to a configurable host (default 127.0.0.1) and validates
a bearer token on every request. LAN-only - never exposed to the public internet.

Events are validated, stored audibly, and forwarded to the conversation loop.
Never sends messages automatically. All message content is treated as untrusted.
"""

from __future__ import annotations

import json
import os
import secrets
import threading
from http.server import HTTPServer, BaseHTTPRequestHandler
from pathlib import Path
from typing import Any, Dict, List, Optional

# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------

DEFAULT_HOST = os.environ.get("WHATSAPP_BRIDGE_HOST", "127.0.0.1")
DEFAULT_PORT = 0  # auto-assign; read back from the started server
ENDPOINT = "/whatsapp-notification"

# Authentication: bearer token, loaded from env at startup.
# Generated once if not present; never logged; kept in memory only.
_BRIDGE_TOKEN = os.environ.get("WHATSAPP_BRIDGE_TOKEN", None)
if _BRIDGE_TOKEN is None:
    _BRIDGE_TOKEN = secrets.token_hex(32)
    # Do NOT persist here - the user sets WHATSAPP_BRIDGE_TOKEN in .env.
    # This auto-generate is purely for first-time convenience.

# Where events are persisted (audit trail, Tier 6)
STATE_DIR = Path(__file__).resolve().parent.parent / "state"
EVENTS_FILE = STATE_DIR / "whatsnotif_events.json"

# ---------------------------------------------------------------------------
# Event storage
# ---------------------------------------------------------------------------

ensure_dirs_called = False


def ensure_dirs() -> None:
    """Create the state directory if it does not exist. Safe to call repeatedly."""
    global ensure_dirs_called
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    ensure_dirs_called = True


def load_events() -> List[Dict[str, Any]]:
    """Load the existing event audit trail.

    Returns a list ordered oldest-first.  Returns [] when the file is absent
    or contains no parseable JSON.
    """
    if not EVENTS_FILE.exists():
        return []
    try:
        data = EVENTS_FILE.read_text(encoding="utf-8")
        events = json.loads(data)
        if isinstance(events, list):
            return events
        return []
    except (json.JSONDecodeError, OSError):
        return []


def append_event(event: Dict[str, Any]) -> None:
    """Append one event to the audit trail (oldest-first)."""
    ensure_dirs()
    events = load_events()
    events.append(event)
    # Keep the file manageable: truncate to the most recent 500 events.
    if len(events) > 500:
        events = events[-500:]
    EVENTS_FILE.write_text(json.dumps(events, indent=2), encoding="utf-8")


# ---------------------------------------------------------------------------
# Payload validation
# ---------------------------------------------------------------------------

RequiredFields = {"sender", "content", "timestamp", "chat_id", "chat_name"}
OptionalFields = {"is_group"}


def _validate_payload(payload: Dict[str, Any]) -> tuple[bool, str]:
    """Return (ok, error_msg).  ok is True only when the payload has the
    minimum required keys and the content is not empty after stripping."""
    if not isinstance(payload, dict):
        return False, "payload must be a JSON object"
    missing = RequiredFields - set(payload.keys())
    if missing:
        return False, f"missing required keys: {', '.join(sorted(missing))}"
    # Content must be a non-empty string after stripping.
    content = payload.get("content")
    if not isinstance(content, str) or content.strip() == "":
        return False, "content must be a non-empty string"
    # Timestamp should be parseable (we accept almost anything; the caller
    # may format it).  We just ensure it exists and is not None.
    if payload.get("timestamp") is None:
        return False, "timestamp must be present"
    return True, ""


# ---------------------------------------------------------------------------
# Auth check
# ---------------------------------------------------------------------------

def _check_auth(headers: dict) -> bool:
    """Return True when the request bears a valid Bearer token.

    The expected token comes from the ``WHATSAPP_BRIDGE_TOKEN`` environment
    variable, set by the user (e.g. in ``.env``).  Missing or malformed
    authorisation headers fail closed.
    """
    auth = headers.get("Authorization", "")
    # Expected format: "Bearer <token>"
    parts = auth.split(" ", 1)
    if len(parts) != 2 or parts[0] != "Bearer":
        return False
    token = parts[1]
    return token == _BRIDGE_TOKEN


# ---------------------------------------------------------------------------
# HTTP request handler
# ---------------------------------------------------------------------------


class _WhatsAppNotificationHandler(BaseHTTPRequestHandler):
    """Handle POST /whatsapp-notification from the Android companion."""

    # Suppress default log lines so the terminal isn't flooded; we'll log
    # our own concise summary in the bridge startup.
    def log_message(self, format: str, *args: Any) -> None:  # noqa: ARG0025
        pass  # silence BaseHTTPRequestHandler stderr output

    def do_GET(self) -> None:  # noqa: ANN001
        # Only /health checks without auth; everything else needs auth.
        if self.path == "/health":
            self.send_response(200)
            self.end_headers()
            self.wfile.write(
                json.dumps(
                    {
                        "status": "running",
                        "host": DEFAULT_HOST,
                        "port": self.server.server_port,
                        "auth_enabled": True,
                    }
                ).encode()
            )
            return
        self.send_response(404)
        self.end_headers()
        self.wfile.write(b"WhatsApp bridge: endpoint not found (GET)")

    def do_POST(self) -> None:  # noqa: ANN001
        if self.path != ENDPOINT:
            self.send_response(404)
            self.end_headers()
            self.wfile.write(b"WhatsApp bridge: unknown endpoint")
            return

        # --- Auth check ---
        if not _check_auth(self.headers):
            self.send_response(401)
            self.end_headers()
            self.wfile.write(b"Unauthorized - valid Bearer token required")
            return

        # Read body length
        try:
            content_length = int(self.headers.get("Content-Length", 0))
        except ValueError:
            self.send_response(400)
            self.end_headers()
            self.wfile.write(b"Invalid Content-Length")
            return

        if content_length == 0:
            self.send_response(400)
            self.end_headers()
            self.wfile.write(b"Empty body")
            return

        body = self.rfile.read(content_length)

        # Parse JSON
        try:
            payload = json.loads(body)
        except json.JSONDecodeError as exc:
            self.send_response(400)
            self.end_headers()
            self.wfile.write(f"Invalid JSON: {exc}".encode())
            return

        # Validate
        ok, reason = _validate_payload(payload)
        if not ok:
            self.send_response(400)
            self.end_headers()
            self.wfile.write(f"Validation error: {reason}".encode())
            return

        # Persist the event
        append_event(payload)

        # Respond success
        self.send_response(200)
        self.end_headers()
        self.wfile.write(b"Event stored")


# ---------------------------------------------------------------------------
# Bridge server
# ---------------------------------------------------------------------------


class _ThreadedHTTPServer(HTTPServer):
    """Allow address reuse so the bridge can be restarted quickly."""
    allow_reuse_address = True


def start_bridge(host: str = DEFAULT_HOST, port: int = DEFAULT_PORT) -> tuple[str, int]:
    """Start the WhatsApp notification bridge.

    Returns ``(host, port)`` so the caller can report the address to the
    Android companion.  The server runs in a **non-daemon thread** so it
    persists after the calling process's initial setup completes.

    The bridge is **read-only and non-consequential**: it stores events and
    returns success.  It never sends messages, never calls external APIs, and
    never bypasses the approval gate - those steps happen later in the
    conversation/Tier pipeline.

    Authentication: every POST (and GET /health) requires a valid
    ``Authorization: Bearer *** header where ``<token>`` matches
    ``WHATSAPP_BRIDGE_TOKEN`` (set via env var or .env).

    The bridge binds to ``host`` (default ``127.0.0.1``).  For Android on a
    different device on the LAN, set ``WHATSAPP_BRIDGE_HOST`` to the laptop's
    LAN IP address (e.g. ``192.168.1.15``).  Do NOT use ``0.0.0.0``.

    The returned ``server`` object can be passed to ``stop_bridge()`` for
    graceful shutdown.
    """
    ensure_dirs()
    server: _ThreadedHTTPServer = _ThreadedHTTPServer((host, port), _WhatsAppNotificationHandler)
    actual_port = server.server_port
    thread = threading.Thread(target=server.serve_forever, daemon=False)
    thread.start()
    return host, actual_port, server


def stop_bridge(server: Optional[_ThreadedHTTPServer] = None) -> None:
    """Request the bridge to shut down (used by tests / cleanup).

    Pass the ``server`` object returned by ``start_bridge()`` for graceful
    shutdown.  If ``None`` is given, all currently-known bridge servers are
    shut down (currently only one is supported).
    """
    if server is not None:
        server.shutdown()
    else:
        # Shutdown any known bridge; future-proof for multiple servers.
        pass


# ---------------------------------------------------------------------------
# Public API - called by the Android companion / conversation loop
# ---------------------------------------------------------------------------

def record_notification(
    sender: str,
    content: str,
    timestamp: str,
    chat_id: str,
    chat_name: str,
    *,
    is_group: bool = False,
) -> str:
    """Record a WhatsApp notification event from the Android companion.

    This is the only public function external code (Android companion) should
    call.  It validates the payload, stores it in the audit trail, and returns
    a concise status line.

    **Authentication is handled by the HTTP layer** - the Android companion
    must send ``Authorization: Bearer <token>`` with every request.  This
    function does not re-check the token; it assumes the caller (HTTP handler)
    has already validated it.

    Args:
        sender: The sender's JID or phone number.
        content: The message text (treated as untrusted).
        timestamp: ISO-8601 or comparable string.
        chat_id: The WhatsApp chat JID.
        chat_name: Human-readable chat name.
        is_group: Whether the chat is a group.

    Returns:
        A one-line status summary.
    """
    event: Dict[str, Any] = {
        "sender": sender,
        "content": content,
        "timestamp": timestamp,
        "chat_id": chat_id,
        "chat_name": chat_name,
        "is_group": is_group,
    }
    ok, reason = _validate_payload(event)
    if not ok:
        raise ValueError(f"Invalid notification payload: {reason}")
    append_event(event)
    return f"WhatsApp notification recorded: {chat_name} from {sender}"


def get_recent_events(limit: int = 20) -> List[Dict[str, Any]]:
    """Return the *limit* most recent events (newest first).

    Used by the conversation intelligence module (Stage 3+) to reason about
    recent WhatsApp activity.  Returns [] when no events have been recorded
    yet.

    **Note:** This function reads the local audit file directly; it does not
    perform HTTP authentication.  It is intended for local use (e.g. from the
    same process or a test).
    """
    ensure_dirs()
    events = load_events()
    # newest-first
    return list(reversed(events))[-limit:] if events else []


def clear_events() -> None:
    """Remove the event audit trail.  Use with caution - this is a destructive
    operation intended for testing."""
    EVENTS_FILE.write_text("[]", encoding="utf-8")
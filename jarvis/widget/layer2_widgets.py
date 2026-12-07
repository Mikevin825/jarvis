"""Widget validation and server-side expansion into visual blocks."""

from __future__ import annotations

from datetime import datetime
import re
from typing import Any
from urllib.parse import urlparse

from .layer1_blocks import (
    BOARD_MAX,
    Block,
    clamp_text,
    collapse_whitespace,
    sanitize_block,
    strip_emoji,
    validate_block,
)

WIDGET_TYPES = (
    "stat",
    "chart",
    "table",
    "rows",
    "timeline",
    "meter",
    "person",
    "chips",
    "text",
    "quote",
    "facts",
    "custom",
)

_TYPE_ALIASES = {
    "kpi": "stat",
    "number": "stat",
    "metric": "stat",
    "bar": "chart",
    "line": "chart",
    "area": "chart",
    "donut": "chart",
    "pie": "chart",
    "list": "rows",
    "schedule": "timeline",
    "progress": "meter",
    "tags": "chips",
}

_FIELD_ALIASES = {
    "data": "series",
    "items": "rows",
    "pairs": "rows",
    "desc": "hint",
    "detail": "hint",
    "comparison": "delta",
}


def normalize_widget(widget: dict[str, Any]) -> dict[str, Any]:
    result = {str(key): value for key, value in widget.items()}
    raw_type = collapse_whitespace(str(result.get("type", ""))).lower()
    result["type"] = _TYPE_ALIASES.get(raw_type, raw_type)
    for old, new in _FIELD_ALIASES.items():
        if old in result and new not in result:
            result[new] = result.pop(old)
    return result


def validate_widget(widget: dict[str, Any], index: int | None = None) -> list[str]:
    prefix = f"widget {index}" if index is not None else "widget"
    if not isinstance(widget, dict):
        return [f"{prefix}: must be an object"]

    normalized = normalize_widget(widget)
    wtype = normalized.get("type")
    if not wtype:
        return [f"{prefix}: type is required"]
    if wtype not in WIDGET_TYPES:
        return [f"{prefix} (type {wtype!r}): type is not supported"]

    errors: list[str] = []
    title = normalized.get("title")
    if title is not None and not isinstance(title, (str, int, float)):
        errors.append(f"{prefix} ({wtype}): title must be text")

    if wtype == "stat":
        if not normalized.get("label") and not normalized.get("title"):
            errors.append(f"{prefix} (stat): label is required")
        if normalized.get("value") is None or normalized.get("value") == "":
            errors.append(f"{prefix} (stat): value is required")
    elif wtype == "chart":
        if not isinstance(normalized.get("series"), list) or not normalized.get("series"):
            errors.append(f"{prefix} (chart): series is required")
        elif len(normalized["series"]) > 5:
            errors.append(f"{prefix} (chart): series exceeds 5")
    elif wtype in ("table", "rows", "timeline", "chips", "facts"):
        if not isinstance(normalized.get("rows"), list) or not normalized.get("rows"):
            errors.append(f"{prefix} ({wtype}): rows is required")
    elif wtype == "meter":
        if normalized.get("value") is None or normalized.get("value") == "":
            errors.append(f"{prefix} (meter): value is required")
    elif wtype == "person":
        if not normalized.get("name") and not normalized.get("title"):
            errors.append(f"{prefix} (person): name is required")
    elif wtype in ("text", "quote"):
        if not normalized.get("text") and not normalized.get("value"):
            errors.append(f"{prefix} ({wtype}): text is required")
    elif wtype == "custom":
        if not isinstance(normalized.get("blocks"), list) or not normalized.get("blocks"):
            errors.append(f"{prefix} (custom): blocks is required")

    asks = normalized.get("asks")
    if asks is not None:
        if not isinstance(asks, list):
            errors.append(f"{prefix} ({wtype}): asks must be a list")
        elif len(asks) > 2:
            errors.append(f"{prefix} ({wtype}): asks exceeds 2")
        else:
            for ask in asks:
                error = validate_tap_ask(ask)
                if error:
                    errors.append(f"{prefix} ({wtype}): {error}")
    return errors


def validate_tap_ask(ask: Any) -> str:
    if not isinstance(ask, str):
        return "ask must be text"
    text = collapse_whitespace(strip_emoji(ask))
    if len(text) > 80:
        return "ask exceeds 80 characters"
    if not text:
        return "ask cannot be empty"
    lower = text.lower()
    if text.startswith("[") or lower.startswith(("system:", "assistant:", "tool:", "user:")):
        return "ask cannot look like system text"
    if "://" in text or urlparse(text if "://" in text else "x://" + text).hostname:
        if "://" in text:
            return "ask cannot contain a web address"
    if re.search(r"(?i)\bhttps?://", text):
        return "ask cannot contain a web address"
    return ""


def stamp_source(widget: dict[str, Any], now: datetime | None = None) -> dict[str, str]:
    source = widget.get("source")
    if not isinstance(source, str) or not collapse_whitespace(source):
        return {}
    moment = now or datetime.now()
    stamp = moment.strftime("%H:%M")
    return {"source": collapse_whitespace(source), "source_time": stamp}


def widget_to_block(widget: dict[str, Any], now: datetime | None = None) -> Block | None:
    normalized = normalize_widget(dict(widget))
    errors = validate_widget(normalized)
    if errors:
        block = sanitize_block({"type": "text", "title": "Invalid widget", "text": "; ".join(errors)})
        block.errors = errors
        return block

    wtype = normalized["type"]
    source_meta = stamp_source(normalized, now)
    title = str(normalized.get("title", "") or "")
    tone = str(normalized.get("tone", "neutral") or "neutral")

    if wtype == "stat":
        raw = {
            "type": "value",
            "title": title,
            "label": normalized.get("label", title),
            "value": normalized.get("value", ""),
            "delta": normalized.get("delta", ""),
            "hint": normalized.get("hint", ""),
            "tone": tone,
            "meta": source_meta,
            "asks": normalized.get("asks", []),
        }
    elif wtype == "chart":
        raw = {
            "type": "chart",
            "title": title,
            "series": normalized["series"],
            "hint": normalized.get("hint", ""),
            "tone": tone,
            "meta": source_meta,
            "asks": normalized.get("asks", []),
        }
    elif wtype in ("table", "rows", "timeline", "chips", "facts"):
        raw = {
            "type": wtype,
            "title": title,
            "rows": normalized["rows"],
            "hint": normalized.get("hint", ""),
            "tone": tone,
            "meta": source_meta,
            "asks": normalized.get("asks", []),
        }
    elif wtype == "meter":
        raw = {
            "type": "meter",
            "title": title,
            "label": normalized.get("label", title),
            "value": normalized.get("value", ""),
            "hint": normalized.get("hint", ""),
            "tone": tone,
            "meta": source_meta,
            "asks": normalized.get("asks", []),
        }
    elif wtype == "person":
        raw = {
            "type": "person",
            "title": normalized.get("name", title),
            "label": normalized.get("name", title),
            "value": normalized.get("role", ""),
            "hint": normalized.get("hint", ""),
            "tone": tone,
            "meta": source_meta,
            "asks": normalized.get("asks", []),
        }
    elif wtype in ("text", "quote"):
        raw = {
            "type": wtype,
            "title": title,
            "value": normalized.get("text", normalized.get("value", "")),
            "hint": normalized.get("attribution", normalized.get("hint", "")),
            "tone": tone,
            "meta": source_meta,
            "asks": normalized.get("asks", []),
        }
    elif wtype == "custom":
        raw_blocks = normalized["blocks"]
        sanitized = []
        for index, item in enumerate(raw_blocks):
            if not isinstance(item, dict):
                return None
            block = sanitize_block(item)
            block_errors = validate_block(block, index + 1)
            if block_errors:
                return None
            sanitized.append(block)
        raw = {
            "type": "text",
            "title": title,
            "value": "",
            "hint": "",
            "meta": source_meta,
            "asks": normalized.get("asks", []),
        }
        block = sanitize_block(raw)
        block.blocks = sanitized
        return block
    else:
        return None

    block = sanitize_block(raw)
    block_errors = validate_block(block)
    if block_errors:
        block.errors = block_errors
        return block
    return block


def widgets_to_blocks(widgets: list[dict[str, Any]]) -> tuple[list[Block], list[str]]:
    if not isinstance(widgets, list):
        return [], ["widgets must be a list"]
    if len(widgets) > BOARD_MAX:
        return [], [f"board has more than {BOARD_MAX} widgets"]

    blocks: list[Block] = []
    errors: list[str] = []
    for index, widget in enumerate(widgets, start=1):
        block = widget_to_block(widget)
        if block is None:
            errors.append(f"widget {index}: could not be expanded")
        elif block.errors:
            errors.append(widget_validation_error(index, widget, block.errors))
        else:
            blocks.append(block)
    return blocks, errors


def widget_validation_error(index: int, widget: dict[str, Any], errors: list[str]) -> str:
    wtype = normalize_widget(widget).get("type", "unknown")
    return f"widget {index} ({wtype}): " + "; ".join(errors)


def apply_widget_aliases(widget: dict[str, Any]) -> dict[str, Any]:
    return normalize_widget(widget)


def _fix_near_miss(widget: dict[str, Any]) -> tuple[dict[str, Any] | None, list[str]]:
    normalized = normalize_widget(dict(widget))
    fixes: list[str] = []
    raw_type = str(widget.get("type", "")).lower()
    if raw_type in _TYPE_ALIASES:
        fixes.append(f"type '{raw_type}' -> '{normalized['type']}'")
    if normalized["type"] not in WIDGET_TYPES:
        return None, fixes
    return normalized, fixes


def strip_model_emoji(value: str) -> str:
    return strip_emoji(value)

"""JARVIS Widget System — Tier 2 block conversion.

Converts 11 widget types into 11 block types for the board pipeline.
Pipeline: apply_field_aliases → validate_widget → expand_widget → build_board.
Emoji stripping is mandatory. Board capped at 12 widgets.
Field aliases: kpi→stat, data→series, items→pairs.
"""

from __future__ import annotations

import re
from dataclasses import dataclass, field
from typing import Any, Dict, List, Optional, Tuple

# ---------------------------------------------------------------------------
# Emoji stripping (mandatory per spec)
# Simplified regex using validated Unicode ranges
# ---------------------------------------------------------------------------

_EmojiRegex = re.compile(
    "["
    "\U0001F600-\U0001F64F"  # emoticons
    "\U0001F300-\U0001F5FF"  # symbols & pictographs
    "\U0001F680-\U0001F6FF"  # transport & map symbols
    "\U0001F1E0-\U0001F1FF"  # flags (iOS)
    "]+",
    flags=re.UNICODE,
)


def strip_emoji(text: str) -> str:
    """Remove all emoji from text. Mandatory per widget spec."""
    return _EmojiRegex.sub("", text)


# -------------------------------------------------------------------------#
# Field aliases (normalize widget fields to block fields)
# #

_FIELD_ALIASES: dict[str, str] = {
    "kpi": "stat",
    "data": "series",
    "items": "pairs",
    "title": "heading",
    "desc": "summary",
    "source": "citation",
    "timestamp": "meta",
}

_REVERSE_ALIASES: dict[str, str] = {v: k for k, v in _FIELD_ALIASES.items()}


def apply_field_aliases(data: dict[str, Any]) -> dict[str, Any]:
    """Normalize dict keys using registered field aliases.

    Mapping (widget → block):
        kpi → stat,  data → series,  items → pairs
        title → heading,  desc → summary,  source → citation
        timestamp → meta
    """
    result: dict[str, Any] = {}
    for key, value in data.items():
        normalized = _FIELD_ALIASES.get(key, key)
        result[normalized] = value
    return result


# -------------------------------------------------------------------------#
# Widget validation
# #


@dataclass
class WidgetValidationError:
    """Raised when a widget fails validation."""

    message: str
    field: Optional[str] = None


def validate_widget(data: dict[str, Any]) -> tuple[bool, Optional[WidgetValidationError]]:
    """Validate a widget's structure and required fields.

    Returns (is_valid, error) — error is None when valid.
    """
    required_fields = {"id", "type", "content"}
    missing = required_fields - set(data.keys())
    if missing:
        msg = "Missing required fields: " + ", ".join(sorted(missing))
        return False, WidgetValidationError(message=msg, field=None)

    # Type-specific validation
    wtype = data.get("type")
    content = data.get("content", {})

    if wtype not in WIDGET_TYPES:
        return False, WidgetValidationError(message="Unknown widget type: " + str(wtype), field="type")

    # Widget-type-specific checks
    if wtype == "kpi" and "kpi" not in content:
        return False, WidgetValidationError(message="kpi widget requires 'kpi' field", field="content")
    if wtype == "chart" and "data" not in content:
        return False, WidgetValidationError(message="chart widget requires 'data' field", field="content")
    if wtype == "timeline" and "events" not in content:
        return False, WidgetValidationError(message="timeline widget requires 'events' field", field="content")

    return True, None


# -------------------------------------------------------------------------#
# Widget types (11 types, one per block)
# #

WIDGET_TYPES = [
    "kpi",
    "chart",
    "timeline",
    "metric",
    "status",
    "alert",
    "summary",
    "insight",
    "quote",
    "callout",
    "divider",
]

# Alias for backwards-compat / shorthand
WIDGET_TYPES_ALIASES: dict[str, str] = {
    "kpi": "kpi",
    "charts": "chart",
    "metrics": "metric",
    "statuses": "status",
    "alerts": "alert",
    "summaries": "summary",
    "insights": "insight",
    "quotes": "quote",
    "callouts": "callout",
    "dividers": "divider",
}

# -------------------------------------------------------------------------#
# Expand widget → block (adds source lines internally)
# #


@dataclass
class Block:
    """A block representation after widget expansion."""

    id: str
    type: str
    heading: str = ""
    summary: str = ""
    stat: str = ""
    series: str = ""
    pairs: str = ""
    citation: str = ""
    meta: str = ""
    source_lines: list[str] = field(default_factory=list)
    raw_content: str = ""


def expand_widget(data: dict[str, Any]) -> Block:
    """Expand a validated widget into a block.

    Adds source lines internally after expansion. Emoji stripping is applied
    to all text fields. Board is capped at 12 widgets — excess are truncated.
    """
    is_valid, error = validate_widget(data)
    if not is_valid:
        raise ValueError(error.message)

    wtype = data["type"]
    content = data.get("content", {})
    w_id = data.get("id", "unknown")

    # Strip emoji from all text
    heading = strip_emoji(content.get("title", content.get("heading", "")))
    summary = strip_emoji(content.get("desc", content.get("summary", "")))
    stat = strip_emoji(content.get("kpi", content.get("stat", "")))
    series = strip_emoji(content.get("data", content.get("series", "")))
    pairs = strip_emoji(content.get("items", content.get("pairs", "")))
    citation = strip_emoji(content.get("source", content.get("citation", "")))
    meta = strip_emoji(content.get("timestamp", content.get("meta", "")))

    # Build source lines internally (capped at 12 per board spec)
    source_lines: list[str] = []
    if len(source_lines) < 12:  # board cap
        source_lines.append("Widget ID: " + w_id)
        source_lines.append("Widget type: " + wtype)
        source_lines.append("Processed at: " + (meta or "N/A"))

    # Construct the block
    block = Block(
        id=w_id,
        type=wtype,
        heading=heading,
        summary=summary,
        stat=stat,
        series=series,
        pairs=pairs,
        citation=citation,
        meta=meta,
        source_lines=source_lines,
        raw_content=str(content),
    )

    return block


# -------------------------------------------------------------------------#
# build_board — assemble blocks into board-ready format
# #


def build_board(widgets: list[dict[str, Any]]) -> list[Block]:
    """Build a board from a list of widgets.

    Pipeline: apply_field_aliases → validate_widget → expand_widget → board.
    Board is capped at 12 widgets; excess are silently dropped.
    """
    # Step 1: apply field aliases first (per spec pipeline)
    aliased = [apply_field_aliases(w) for w in widgets]

    # Step 2: validate each widget
    validated: list[dict[str, Any]] = []
    for a in aliased:
        is_valid, error = validate_widget(a)
        if is_valid:
            validated.append(a)
        # Skip invalid widgets silently

    # Step 3: expand to blocks (capped at 12)
    blocks: list[Block] = []
    for widget in validated[:12]:  # board cap
        block = expand_widget(widget)
        blocks.append(block)

    return blocks


# -------------------------------------------------------------------------#
# Convenience: create widget from simple dict
# #


def make_kpi_widget(widget_id: str, value: str, label: str = "") -> dict[str, Any]:
    """Create a KPI widget dict."""
    return {
        "id": widget_id,
        "type": "kpi",
        "content": {
            "title": label,
            "kpi": value,
        },
    }


def make_chart_widget(widget_id: str, data: str, title: str = "") -> dict[str, Any]:
    """Create a chart widget dict."""
    return {
        "id": widget_id,
        "type": "chart",
        "content": {
            "title": title,
            "data": data,
        },
    }


def make_timeline_widget(widget_id: str, events: str, title: str = "") -> dict[str, Any]:
    """Create a timeline widget dict."""
    return {
        "id": widget_id,
        "type": "timeline",
        "content": {
            "title": title,
            "events": events,
        },
    }


# -------------------------------------------------------------------------#
# Exported symbols
# #

__all__ = [
    "strip_emoji",
    "apply_field_aliases",
    "validate_widget",
    "WidgetValidationError",
    "WIDGET_TYPES",
    "expand_widget",
    "build_board",
    "Block",
    "make_kpi_widget",
    "make_chart_widget",
    "make_timeline_widget",
]
from .board import BoardState, build_board_tools
from .layer1_blocks import Block, clamp_text, strip_emoji, validate_block
from .layer2_widgets import (
    normalize_widget,
    validate_tap_ask,
    validate_widget,
    widget_to_block,
    widgets_to_blocks,
)

__all__ = [
    "Block",
    "BoardState",
    "build_board_tools",
    "clamp_text",
    "normalize_widget",
    "strip_emoji",
    "validate_block",
    "validate_tap_ask",
    "validate_widget",
    "widget_to_block",
    "widgets_to_blocks",
]
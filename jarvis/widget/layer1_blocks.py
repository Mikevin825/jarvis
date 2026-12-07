"""Closed set of blocks used by the JARVIS visual board."""

from __future__ import annotations

import re
from dataclasses import dataclass, field
from typing import Any, Iterable

TITLE_MAX = 80
LABEL_MAX = 60
VALUE_MAX = 40
TEXT_MAX = 400
ROW_MAX = 50
SERIES_MAX = 5
BOARD_MAX = 12
WIDGET_MAX_ASKS = 2

VALID_BLOCK_TYPES = (
    "value",
    "chart",
    "table",
    "rows",
    "meter",
    "timeline",
    "person",
    "chips",
    "text",
    "quote",
    "facts",
)
VALID_TONES = ("good", "bad", "attention", "neutral")

_FACE_EMOJI = re.compile(
    "["
    "\U0001F600-\U0001F64F"
    "\U0001F300-\U0001F5FF"
    "\U0001F680-\U0001F6FF"
    "\U0001F1E0-\U0001F1FF"
    "]",
    flags=re.UNICODE,
)
_WHITESPACE = re.compile(r"\s+")
_HEX_COLOR = re.compile(r"#[0-9a-fA-F]{3,8}\b")


def collapse_whitespace(value: str) -> str:
    return _WHITESPACE.sub(" ", str(value or "")).strip()


def strip_emoji(value: str) -> str:
    """Strip emoji while retaining arrows, stars, and check-box symbols."""
    return _FACE_EMOJI.sub("", collapse_whitespace(value))


def clamp_text(value: str, limit: int) -> str:
    text = strip_emoji(value)
    return text if len(text) <= limit else text[:limit].rstrip() + "..."


@dataclass
class Block:
    type: str
    title: str = ""
    label: str = ""
    value: str = ""
    delta: str = ""
    hint: str = ""
    tone: str = "neutral"
    rows: list[dict[str, str]] | None = None
    series: list[dict[str, Any]] | None = None
    meta: dict[str, str] = field(default_factory=dict)
    asks: list[str] = field(default_factory=list)
    blocks: list["Block"] = field(default_factory=list)
    errors: list[str] = field(default_factory=list)


def validate_block(block: Block, index: int | None = None) -> list[str]:
    prefix = f"block {index}" if index is not None else "block"
    errors: list[str] = []
    if block.type not in VALID_BLOCK_TYPES:
        errors.append(f"{prefix}: type is not valid")
        return errors
    if block.tone not in VALID_TONES:
        errors.append(f"{prefix}: tone must be good, bad, attention, or neutral")

    if len(block.title) > TITLE_MAX:
        errors.append(f"{prefix}: title exceeds {TITLE_MAX} characters")
    if len(block.label) > LABEL_MAX:
        errors.append(f"{prefix}: label exceeds {LABEL_MAX} characters")
    if len(block.value) > VALUE_MAX:
        errors.append(f"{prefix}: value exceeds {VALUE_MAX} characters")
    if len(block.hint) > TEXT_MAX:
        errors.append(f"{prefix}: hint exceeds {TEXT_MAX} characters")
    if len(block.asks) > WIDGET_MAX_ASKS:
        errors.append(f"{prefix}: asks exceeds {WIDGET_MAX_ASKS}")

    if block.type == "table" and block.rows is not None and len(block.rows) > ROW_MAX:
        errors.append(f"{prefix}: table has more than {ROW_MAX} rows")
    if block.type == "chart" and block.series is not None and len(block.series) > SERIES_MAX:
        errors.append(f"{prefix}: chart has more than {SERIES_MAX} series")
    if block.type in ("rows", "timeline", "chips") and block.rows is not None and len(block.rows) > ROW_MAX:
        errors.append(f"{prefix}: {block.type} has more than {ROW_MAX} rows")
    if block.type == "facts" and block.rows is not None and len(block.rows) > ROW_MAX:
        errors.append(f"{prefix}: facts has more than {ROW_MAX} pairs")
    return errors


def sanitize_block(block: dict[str, Any] | Block) -> Block:
    if isinstance(block, Block):
        raw = {
            "type": block.type,
            "title": block.title,
            "label": block.label,
            "value": block.value,
            "delta": block.delta,
            "hint": block.hint,
            "tone": block.tone,
            "rows": block.rows,
            "series": block.series,
            "meta": block.meta,
            "asks": block.asks,
            "blocks": block.blocks,
        }
    else:
        raw = block

    rows = raw.get("rows")
    if isinstance(rows, list):
        rows = [
            {str(k): clamp_text(str(v), TEXT_MAX) for k, v in row.items()}
            for row in rows[:ROW_MAX]
            if isinstance(row, dict)
        ]
    series = raw.get("series")
    if isinstance(series, list):
        series = [
            {str(k): clamp_text(str(v), TEXT_MAX) if k != "value" else str(v)
             for k, v in point.items()}
            for point in series[:SERIES_MAX]
            if isinstance(point, dict)
        ]

    return Block(
        type=collapse_whitespace(str(raw.get("type", ""))).lower(),
        title=clamp_text(str(raw.get("title", "")), TITLE_MAX),
        label=clamp_text(str(raw.get("label", raw.get("title", ""))), LABEL_MAX),
        value=clamp_text(str(raw.get("value", "")), VALUE_MAX),
        delta=clamp_text(str(raw.get("delta", "")), 40),
        hint=clamp_text(str(raw.get("hint", "")), TEXT_MAX),
        tone=collapse_whitespace(str(raw.get("tone", "neutral"))).lower(),
        rows=rows,
        series=series,
        meta=dict(raw.get("meta") or {}) if isinstance(raw.get("meta"), dict) else {},
        asks=[clamp_text(str(a), 80) for a in (raw.get("asks") or [])[:WIDGET_MAX_ASKS]],
        blocks=list(raw.get("blocks") or []) if isinstance(raw.get("blocks"), list) else [],
    )


def find_raw_hex_colors(source: str) -> list[str]:
    return sorted(set(_HEX_COLOR.findall(source)))


# Compatibility helpers for older callers and tests.
_clamp_title = lambda value: clamp_text(value, TITLE_MAX)
_clamp_value = lambda value: clamp_text(value, VALUE_MAX)
_clamp_delta = lambda value: clamp_text(value, 40)
_clamp_hint = lambda value: clamp_text(value, TEXT_MAX)
_validate_block = validate_block

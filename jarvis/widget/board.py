"""In-memory board state and model-facing show/update/remove tools."""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Callable
from uuid import uuid4

from ..tools.base import Tool
from .layer1_blocks import BOARD_MAX
from .layer2_widgets import widgets_to_blocks


@dataclass
class BoardWidget:
    id: str
    widget: dict
    blocks: list


@dataclass
class BoardState:
    widgets: list[BoardWidget] = field(default_factory=list)
    on_tap: Callable[[str], str] | None = None

    def show(self, widgets: list[dict], mode: str = "replace") -> list[str]:
        valid, errors = widgets_to_blocks(widgets)
        if errors:
            raise ValueError("; ".join(errors))
        if mode not in ("replace", "add"):
            raise ValueError("mode must be replace or add")
        if mode == "replace":
            self.widgets = []
        for index, widget in enumerate(widgets):
            block_index = min(index, len(valid) - 1)
            if block_index < 0:
                continue
            self.widgets.append(BoardWidget(str(uuid4()), widget, [valid[block_index]]))
            if len(self.widgets) >= BOARD_MAX:
                break
        return [w.id for w in self.widgets]

    def update(self, widget_id: str, widget: dict) -> str:
        valid, errors = widgets_to_blocks([widget])
        if errors:
            raise ValueError("; ".join(errors))
        for index, current in enumerate(self.widgets):
            if current.id == widget_id:
                self.widgets[index] = BoardWidget(widget_id, widget, valid)
                return widget_id
        raise ValueError(f"widget id '{widget_id}' was not found")

    def remove(self, widget_id: str) -> bool:
        before = len(self.widgets)
        self.widgets = [w for w in self.widgets if w.id != widget_id]
        return len(self.widgets) != before

    def summary(self) -> str:
        if not self.widgets:
            return "The board is empty."
        parts = []
        for widget in self.widgets:
            title = str(widget.widget.get("title") or widget.widget.get("type") or "Untitled")
            parts.append(f"{widget.id}: {title}")
        return "Now shown: " + "; ".join(parts)

    def to_payload(self) -> dict:
        cards = []
        for widget in self.widgets:
            cards.append({
                "id": widget.id,
                "widget": widget.widget,
                "blocks": [
                    {
                        "type": block.type,
                        "title": block.title,
                        "label": block.label,
                        "value": block.value,
                        "delta": block.delta,
                        "hint": block.hint,
                        "tone": block.tone,
                        "rows": block.rows or [],
                        "series": block.series or [],
                        "meta": block.meta,
                        "asks": block.asks,
                        "blocks": [
                            {
                                "type": child.type,
                                "title": child.title,
                                "label": child.label,
                                "value": child.value,
                                "delta": child.delta,
                                "hint": child.hint,
                                "tone": child.tone,
                                "rows": child.rows or [],
                                "series": child.series or [],
                                "meta": child.meta,
                                "asks": child.asks,
                            }
                            for child in getattr(block, "blocks", [])
                        ],
                    }
                    for block in widget.blocks
                ],
            })
        return {"widgets": cards, "count": len(cards)}

    def tap(self, widget_id: str, ask: str) -> str:
        widget = next((w for w in self.widgets if w.id == widget_id), None)
        if widget is None:
            return "That card is no longer shown."
        asks = widget.widget.get("asks") or []
        if ask not in asks:
            return "That question is not available on this card."
        if self.on_tap is None:
            return "Tap-to-ask is not connected to the conversation."
        return self.on_tap(ask)


def build_board_tools(state: BoardState) -> list[Tool]:
    flat_widget = {
        "type": "object",
        "properties": {
            "type": {"type": "string", "description": "Widget type"},
            "title": {"type": "string"},
            "label": {"type": "string"},
            "value": {"type": "string"},
            "delta": {"type": "string"},
            "hint": {"type": "string"},
            "tone": {"type": "string"},
            "name": {"type": "string"},
            "role": {"type": "string"},
            "text": {"type": "string"},
            "attribution": {"type": "string"},
            "source": {"type": "string"},
            "series": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "label": {"type": "string"},
                        "value": {"type": "string"},
                    },
                },
            },
            "rows": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "label": {"type": "string"},
                        "title": {"type": "string"},
                        "detail": {"type": "string"},
                        "value": {"type": "string"},
                        "meta": {"type": "string"},
                        "name": {"type": "string"},
                        "role": {"type": "string"},
                    },
                },
            },
            "asks": {
                "type": "array",
                "items": {"type": "string"},
            },
            "blocks": {
                "type": "array",
                "items": {"type": "object"},
            },
        },
    }
    show_description = (
        "Display widgets on JARVIS's shared board. This updates the browser board "
        "and the floating desktop widget window when its companion is running. "
        "If the user explicitly asks to show, display, open, or put something "
        "on screen as a widget, call this tool instead of only describing it. "
        "stat: label, value, delta?, hint?, tone?, asks?, source?. "
        "chart: title?, series, hint?, tone?, asks?, source?. "
        "table: title?, rows, hint?, tone?, asks?, source?. "
        "rows: title?, rows, hint?, tone?, asks?, source?. "
        "timeline: title?, rows, hint?, tone?, asks?, source?. "
        "meter: label?, value, hint?, tone?, asks?, source?. "
        "person: name, role?, hint?, tone?, asks?, source?. "
        "chips: title?, rows, hint?, tone?, asks?, source?. "
        "text: title?, text, tone?, asks?, source?. "
        "quote: title?, text, attribution?, tone?, asks?, source?. "
        "facts: title?, rows, tone?, asks?, source?. "
        "custom: title?, blocks, tone?, asks?, source?."
    )
    if len(show_description) > 12000:
        raise RuntimeError("board tool description exceeds 12,000 characters")

    def show(widgets: list[dict], mode: str = "replace") -> str:
        try:
            state.show(widgets, mode)
            return state.summary()
        except ValueError as exc:
            return f"Board not changed: {exc}"

    def update(widget_id: str, widget: dict) -> str:
        try:
            state.update(widget_id, widget)
            return state.summary()
        except ValueError as exc:
            return f"Widget not changed: {exc}"

    def remove(widget_id: str) -> str:
        if state.remove(widget_id):
            return state.summary()
        return f"Widget {widget_id} was not found."

    return [
        Tool(
            name="show",
            description=show_description,
            parameters={
                "type": "object",
                "properties": {
                    "widgets": {"type": "array", "items": flat_widget},
                    "mode": {"type": "string"},
                },
                "required": ["widgets"],
            },
            func=show,
        ),
        Tool(
            name="update",
            description=(
                "Update one board widget by id. The browser board and floating "
                "desktop window update from the shared board state."
            ),
            parameters={
                "type": "object",
                "properties": {
                    "widget_id": {"type": "string"},
                    "widget": flat_widget,
                },
                "required": ["widget_id", "widget"],
            },
            func=update,
        ),
        Tool(
            name="remove",
            description="Remove one board widget by id.",
            parameters={
                "type": "object",
                "properties": {"widget_id": {"type": "string"}},
                "required": ["widget_id"],
            },
            func=remove,
        ),
    ]

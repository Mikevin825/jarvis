"""Floating Tkinter window for the live JARVIS board."""

from __future__ import annotations

import fcntl
import json
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
TOKEN_FILE = ROOT / "state" / "mobile-token.txt"
LOCK_FILE = ROOT / "state" / "widget-window.lock"
BOARD_URL = "http://127.0.0.1:8794/api/board"
POLL_MS = 1200

BG = "#14161a"
PANEL = "#1c1f26"
FG = "#e6e8ec"
MUTED = "#8b93a1"
ACCENT = "#5aa9e6"
GOOD = "#98c379"
BAD = "#e06c75"
ATTENTION = "#d2a848"


def _text(value: Any) -> str:
    return str(value or "").strip()


def board_cards(payload: dict[str, Any]) -> list[dict[str, Any]]:
    """Extract the validated, display-only card data from the board API."""
    result: list[dict[str, Any]] = []
    widgets = payload.get("widgets")
    if not isinstance(widgets, list):
        return result
    for item in widgets[:12]:
        if not isinstance(item, dict):
            continue
        widget = item.get("widget") if isinstance(item.get("widget"), dict) else {}
        blocks = item.get("blocks") if isinstance(item.get("blocks"), list) else []
        block = blocks[0] if blocks and isinstance(blocks[0], dict) else {}
        result.append({
            "id": _text(item.get("id")),
            "title": _text(block.get("title") or widget.get("title") or widget.get("type") or "Widget"),
            "type": _text(block.get("type")),
            "label": _text(block.get("label")),
            "value": _text(block.get("value")),
            "delta": _text(block.get("delta")),
            "hint": _text(block.get("hint")),
            "tone": _text(block.get("tone") or "neutral"),
            "rows": block.get("rows") if isinstance(block.get("rows"), list) else [],
            "series": block.get("series") if isinstance(block.get("series"), list) else [],
            "meta": block.get("meta") if isinstance(block.get("meta"), dict) else {},
            "blocks": block.get("blocks") if isinstance(block.get("blocks"), list) else [],
        })
    return result


def _numeric(value: Any) -> float:
    match = re.search(r"[-+]?\d[\d,]*(?:\.\d+)?", _text(value))
    if not match:
        return 0.0
    try:
        return float(match.group().replace(",", ""))
    except ValueError:
        return 0.0


class WidgetWindow:
    def __init__(self) -> None:
        import tkinter as tk

        self.tk = tk
        self.token = TOKEN_FILE.read_text(encoding="utf-8").strip()
        if not self.token:
            raise RuntimeError(f"No pairing token found in {TOKEN_FILE}")
        self.root = tk.Tk()
        self.root.title("JARVIS Widgets")
        self.root.configure(bg=BG)
        self.root.geometry("390x620")
        self.root.minsize(320, 260)
        self.root.attributes("-topmost", True)
        self.root.protocol("WM_DELETE_WINDOW", self.hide)
        self.signature: str | None = None

        header = tk.Frame(self.root, bg=BG)
        header.pack(fill="x", padx=12, pady=(10, 6))
        tk.Label(
            header, text="JARVIS BOARD", bg=BG, fg=FG,
            font=("TkDefaultFont", 10, "bold"),
        ).pack(side="left")
        self.status = tk.Label(header, text="Connecting", bg=BG, fg=MUTED)
        self.status.pack(side="left", padx=(10, 0))
        tk.Button(
            header, text="Hide", command=self.hide, bg=PANEL, fg=FG,
            activebackground=PANEL, activeforeground=FG, relief="flat",
        ).pack(side="right")

        body = tk.Frame(self.root, bg=BG)
        body.pack(fill="both", expand=True, padx=10, pady=(0, 10))
        self.canvas = tk.Canvas(body, bg=BG, highlightthickness=0)
        scroll = tk.Scrollbar(body, orient="vertical", command=self.canvas.yview)
        self.canvas.configure(yscrollcommand=scroll.set)
        scroll.pack(side="right", fill="y")
        self.canvas.pack(side="left", fill="both", expand=True)
        self.cards_frame = tk.Frame(self.canvas, bg=BG)
        self.canvas_window = self.canvas.create_window(
            (0, 0), window=self.cards_frame, anchor="nw"
        )
        self.cards_frame.bind(
            "<Configure>",
            lambda _event: self.canvas.configure(
                scrollregion=self.canvas.bbox("all")
            ),
        )
        self.canvas.bind(
            "<Configure>",
            lambda event: self.canvas.itemconfigure(
                self.canvas_window, width=event.width
            ),
        )
        self.root.after(POLL_MS, self.poll)

    def hide(self) -> None:
        self.root.withdraw()

    def _fetch(self) -> list[dict[str, Any]]:
        request = urllib.request.Request(
            BOARD_URL,
            headers={"X-Jarvis-Token": self.token},
        )
        with urllib.request.urlopen(request, timeout=1.5) as response:
            if response.status != 200:
                raise RuntimeError(f"board API returned HTTP {response.status}")
            payload = json.loads(response.read().decode("utf-8"))
        if not isinstance(payload, dict):
            raise ValueError("board API returned an invalid response")
        return board_cards(payload)

    def poll(self) -> None:
        try:
            cards = self._fetch()
        except (urllib.error.URLError, TimeoutError, ValueError, json.JSONDecodeError) as exc:
            self.status.configure(text=f"Offline: {exc}", fg=BAD)
        except RuntimeError as exc:
            self.status.configure(text=str(exc), fg=BAD)
        else:
            signature = json.dumps(cards, sort_keys=True, ensure_ascii=False)
            changed = signature != self.signature
            self.signature = signature
            self.status.configure(text=f"{len(cards)} widget(s)", fg=MUTED)
            if not cards:
                self.root.withdraw()
            else:
                if changed:
                    self._draw(cards)
                    self.root.deiconify()
                    self.root.lift()
        self.root.after(POLL_MS, self.poll)

    def _draw(self, cards: list[dict[str, Any]]) -> None:
        for child in self.cards_frame.winfo_children():
            child.destroy()
        for card in cards:
            self._draw_card(card)
        self.canvas.yview_moveto(0)

    def _draw_card(self, card: dict[str, Any]) -> None:
        tk = self.tk
        frame = tk.Frame(
            self.cards_frame, bg=PANEL, padx=12, pady=10,
            highlightbackground="#303642", highlightthickness=1,
        )
        frame.pack(fill="x", pady=(0, 8))
        tk.Label(
            frame, text=card["title"], bg=PANEL, fg=FG,
            font=("TkDefaultFont", 10, "bold"), anchor="w", justify="left",
            wraplength=320,
        ).pack(fill="x", pady=(0, 8))

        kind = card["type"]
        if kind == "value":
            self._label(frame, card["label"], muted=True)
            self._label(frame, card["value"], size=21, bold=True, color=ACCENT)
            tone_color = {
                "good": GOOD, "bad": BAD, "attention": ATTENTION,
            }.get(card["tone"], MUTED)
            self._label(frame, card["delta"], color=tone_color)
            self._label(frame, card["hint"], muted=True)
        elif kind == "chart":
            self._draw_series(frame, card["series"])
        elif kind == "meter":
            self._label(frame, card["label"], muted=True)
            self._draw_meter(frame, card["value"])
            self._label(frame, f"{card['value']}  {card['hint']}".strip(), muted=True)
        elif kind == "person":
            self._label(frame, card["label"], size=16, bold=True, color=ACCENT)
            self._label(frame, card["value"], muted=True)
            self._label(frame, card["hint"], muted=True)
        elif kind == "quote":
            self._label(frame, f"“{card['value']}”", italic=True)
            self._label(frame, card["hint"], muted=True)
        elif kind == "text":
            self._label(frame, card["hint"] or card["value"])
        elif card["rows"]:
            self._draw_rows(frame, card["rows"])
        elif card["value"] or card["hint"]:
            self._label(frame, card["value"] or card["hint"])

        meta = card.get("meta") or {}
        source = _text(meta.get("source"))
        if source:
            stamp = _text(meta.get("source_time"))
            self._label(frame, f"{source} · {stamp}".rstrip(" ·"), muted=True)
        for child in card.get("blocks", []):
            if isinstance(child, dict):
                self._label(frame, _text(child.get("title")), bold=True)
                self._label(frame, _text(child.get("value") or child.get("hint")))
                if isinstance(child.get("rows"), list):
                    self._draw_rows(frame, child["rows"])

    def _label(
        self,
        parent,
        text: str,
        *,
        muted: bool = False,
        size: int = 9,
        bold: bool = False,
        italic: bool = False,
        color: str | None = None,
    ) -> None:
        if not text:
            return
        weight = "bold" if bold else "normal"
        slant = "italic" if italic else "roman"
        self.tk.Label(
            parent,
            text=text,
            bg=PANEL,
            fg=color or (MUTED if muted else FG),
            font=("TkDefaultFont", size, weight, slant),
            anchor="w",
            justify="left",
            wraplength=320,
        ).pack(fill="x", pady=(0, 3))

    def _draw_rows(self, parent, rows: list[Any]) -> None:
        tk = self.tk
        for row in rows[:50]:
            if not isinstance(row, dict):
                continue
            title = _text(row.get("title") or row.get("label") or row.get("name"))
            detail = _text(row.get("detail") or row.get("value") or row.get("meta"))
            line = tk.Frame(parent, bg=PANEL)
            line.pack(fill="x", pady=2)
            tk.Label(
                line, text=title, bg=PANEL, fg=FG, anchor="w",
                justify="left", wraplength=190,
            ).pack(side="left", fill="x", expand=True)
            tk.Label(
                line, text=detail, bg=PANEL, fg=MUTED, anchor="e",
                justify="right", wraplength=140,
            ).pack(side="right")

    def _draw_series(self, parent, series: list[Any]) -> None:
        tk = self.tk
        values = [_numeric(point.get("value")) for point in series[:5] if isinstance(point, dict)]
        maximum = max((abs(value) for value in values), default=0) or 1
        for point, value in zip(series[:5], values):
            if not isinstance(point, dict):
                continue
            line = tk.Frame(parent, bg=PANEL)
            line.pack(fill="x", pady=2)
            tk.Label(
                line, text=_text(point.get("label")), bg=PANEL, fg=MUTED,
                width=8, anchor="w",
            ).pack(side="left")
            track = tk.Canvas(line, height=10, bg=BG, highlightthickness=0)
            track.pack(side="left", fill="x", expand=True, padx=5)
            track.update_idletasks()
            width = max(2, int(track.winfo_width() * abs(value) / maximum))
            track.create_rectangle(0, 1, width, 9, fill=ACCENT, outline="")
            tk.Label(
                line, text=_text(point.get("value")), bg=PANEL, fg=FG,
                anchor="e", width=9,
            ).pack(side="right")

    def _draw_meter(self, parent, value: str) -> None:
        canvas = self.tk.Canvas(parent, height=12, bg=BG, highlightthickness=0)
        canvas.pack(fill="x", pady=5)
        canvas.update_idletasks()
        fraction = max(0.0, min(100.0, _numeric(value))) / 100
        width = max(1, int(canvas.winfo_width() * fraction))
        canvas.create_rectangle(0, 0, canvas.winfo_width(), 12, fill="#303642", outline="")
        canvas.create_rectangle(0, 0, width, 12, fill=ACCENT, outline="")

    def run(self) -> None:
        self.root.mainloop()


def main() -> int:
    lock_handle = LOCK_FILE.open("a", encoding="utf-8")
    try:
        fcntl.flock(lock_handle, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except BlockingIOError:
        return 0
    try:
        WidgetWindow().run()
    except (ImportError, OSError, RuntimeError) as exc:
        print(f"JARVIS floating board could not start: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

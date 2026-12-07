"""Desktop launcher for the integrated JARVIS app.

Starts the local server if needed, then opens the interface in a native
WebKitGTK window with no browser tabs, address bar, or browser chrome.
"""

import subprocess
import sys
import time
import urllib.request
from pathlib import Path
from urllib.parse import quote


ROOT = Path(__file__).resolve().parent.parent
URL = "http://localhost:8794/"
HEALTH = URL + "api/health"


def _read_token() -> str:
    token_file = ROOT / "state" / "mobile-token.txt"
    try:
        token = token_file.read_text(encoding="utf-8").strip()
    except OSError as exc:
        raise RuntimeError(
            "JARVIS could not load its local session. Close and reopen the app."
        ) from exc
    if not token:
        raise RuntimeError(
            "JARVIS could not load its local session. Close and reopen the app."
        )
    return token


def _desktop_url(token: str) -> str:
    return f"{URL}desktop?desktop=1#token={quote(token, safe='')}"


def is_server_up() -> bool:
    try:
        with urllib.request.urlopen(HEALTH, timeout=2) as response:
            return response.status == 200
    except Exception:
        return False


def _show_error(message: str) -> None:
    try:
        import tkinter as tk
        from tkinter import messagebox

        root = tk.Tk()
        root.withdraw()
        messagebox.showerror("JARVIS could not start", message, parent=root)
        root.destroy()
    except Exception:
        print(message, file=sys.stderr)


def _open_native_window(url: str) -> None:
    try:
        import webview
    except ImportError as exc:
        raise RuntimeError(
            "The native JARVIS window needs its desktop dependencies. "
            "Install them with `.venv/bin/pip install -e '.[desktop]'`."
        ) from exc

    webview.create_window(
        "JARVIS",
        url,
        width=1440,
        height=900,
        min_size=(960, 640),
        background_color="#080a12",
    )
    webview.start(gui="gtk", debug=False)


def main() -> int:
    python = ROOT / ".venv" / "bin" / "python"
    server_process = None
    if not is_server_up():
        if not python.exists():
            _show_error(
                f"No JARVIS virtual environment found at {python}.\n"
                "Create it with: python3 -m venv .venv"
            )
            return 1
        server_process = subprocess.Popen(
            [str(python), "mobile_server.py"],
            cwd=str(ROOT),
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            start_new_session=True,
        )
        for _ in range(30):
            if is_server_up():
                break
            time.sleep(0.5)
        else:
            server_process.terminate()
            _show_error(
                "The JARVIS server did not start within 15 seconds.\n"
                "Check the server configuration and try again."
            )
            return 1

    try:
        _open_native_window(_desktop_url(_read_token()))
    except (RuntimeError, OSError) as exc:
        _show_error(str(exc))
        return 1
    finally:
        if server_process is not None and server_process.poll() is None:
            server_process.terminate()
            try:
                server_process.wait(timeout=5)
            except subprocess.TimeoutExpired:
                server_process.kill()
                server_process.wait()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

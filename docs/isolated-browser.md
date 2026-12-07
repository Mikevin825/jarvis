# Isolated browser — Layers 1–2

These layers install a dedicated Chromium build, provide a disposable headless
browser session, and enforce a network destination policy. They do not yet
expose web search, page navigation, or form actions to JARVIS.

## Setup

Install the optional, exactly pinned Playwright dependency, then explicitly
download its matching Chromium build into JARVIS's own data directory:

```bash
.venv/bin/pip install -e '.[isolated-browser]'
.venv/bin/python -m jarvis.isolated_browser.install
```

The download is not part of normal JARVIS startup. The setup command records
the Playwright version, executable location, and SHA-256 digest in
`browser-integrity.json`. At launch, JARVIS checks the pinned version and
recomputes the executable digest; a mismatch is an error, not a fallback.
Data is stored under `${XDG_DATA_HOME:-~/.local/share}/jarvis/isolated-browser`
(or `JARVIS_BROWSER_DATA_DIR` when explicitly set). Keep this directory private.

## Runtime boundaries

- Each task starts its own headless Chromium process and a new empty context.
- Chromium sandboxing is explicitly enabled; TLS verification is not relaxed.
- The browser receives a minimal environment and a temporary, task-specific
  home, config, cache, data, and temporary directory.
- Chromium's password storage uses the basic backend and mock keychain.
- Service workers and downloads are disabled in the context.
- The process, context, and temporary home are closed and removed when the task
  exits, including when task setup or use raises an error.
- The user's normal browser, profile, cookies, credentials, and extensions are
  not used.

## Layer 2 network boundary

Every HTTP(S) request from the isolated context—including redirects and
subresources—is intercepted before it continues. The policy rejects credentials
embedded in URLs, unsupported schemes, malformed or nonstandard numeric IP
forms, and any literal or DNS-resolved address that is not globally routable.
All DNS answers must be public; a mixed public/private answer is rejected.
WebSocket connections are disabled.

This is an application-level request guard, not an operating-system network
firewall. DNS answers are checked immediately before Chromium continues the
request, but the browser performs its own connection lookup; this check does not
pin the browser connection to the validated answer. Do not treat this layer as
a complete defense against DNS rebinding or other non-HTTP network channels.
Those require stronger egress isolation before enabling general browsing.

Layers 1–2 deliberately stop before providing website access. The opt-in runtime
smoke test opens only `about:blank`; research and form interactions remain
unavailable until their later, separately reviewed layers.

Run the smoke test explicitly after setup:

```bash
JARVIS_RUN_BROWSER_SMOKE=1 .venv/bin/python -m pytest tests/test_isolated_browser.py -q
```

On Linux distributions not directly supported by Playwright, setup may use its
Ubuntu-compatible Chromium build. Required system libraries and a working
Chromium sandbox are still necessary; do not disable the sandbox to work around
launch errors.

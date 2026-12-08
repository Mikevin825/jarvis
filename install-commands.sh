#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
BIN="${JARVIS_BIN_DIR:-$HOME/.local/bin}"
MARKER="# Managed by the JARVIS command installer."

commands=(
    jarvis "$ROOT/.venv/bin/jarvis"
    jarvis-desktop "$ROOT/jarvis-desktop"
    jarvis-mobile "$ROOT/jarvis-mobile"
    jarvis-dash "$ROOT/jarvis-dash"
    jarvis-speak "$ROOT/jarvis-speak"
    jarvis-wake "$ROOT/jarvis-wake"
    jarvis-sentinel "$ROOT/.venv/bin/jarvis-sentinel"
    jarvis-browser-setup "$ROOT/.venv/bin/jarvis-browser-setup"
    jarvis-heartbeat "$ROOT/run-heartbeat"
    jarvis-tests "$ROOT/run-tests"
    jarvis-build-apk "$ROOT/build-apk.sh"
    jarvis-test-apk "$ROOT/test-apk.sh"
    jarvis-install "$ROOT/install-commands.sh"
)

for ((i = 0; i < ${#commands[@]}; i += 2)); do
    name="${commands[i]}"
    target="${commands[i + 1]}"
    if [[ ! -x "$target" ]]; then
        printf 'Cannot install %s: command is missing or not executable: %s\n' \
            "$name" "$target" >&2
        exit 1
    fi

    installed="$BIN/$name"
    if [[ -e "$installed" || -L "$installed" ]]; then
        if [[ ! -f "$installed" ]] || ! grep -Fqx "$MARKER" "$installed"; then
            printf 'Refusing to overwrite an unmanaged command: %s\n' "$installed" >&2
            exit 1
        fi
    fi
done

mkdir -p "$BIN"
for ((i = 0; i < ${#commands[@]}; i += 2)); do
    name="${commands[i]}"
    target="${commands[i + 1]}"
    temporary="$(mktemp "$BIN/.jarvis-command.XXXXXX")"
    {
        printf '#!/usr/bin/env bash\n%s\nset -euo pipefail\nexec ' "$MARKER"
        printf '%q' "$target"
        printf ' "$@"\n'
    } >"$temporary"
    chmod 755 "$temporary"
    mv -f -- "$temporary" "$BIN/$name"
done

printf 'Installed %d JARVIS commands in %s\n' "$(( ${#commands[@]} / 2 ))" "$BIN"
case ":$PATH:" in
    *":$BIN:"*) ;;
    *) printf 'Add %s to PATH in your shell startup file, then reopen the terminal.\n' "$BIN" ;;
esac

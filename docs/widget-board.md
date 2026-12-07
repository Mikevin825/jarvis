# JARVIS visual board

## Blocks

The page can render only these server-produced blocks: value, chart, table,
rows, meter, timeline, person, chips, text, quote, facts, and custom blocks
built from the same list.

The model cannot write HTML, CSS, JavaScript, or raw colors. Links are only
displayed as links when they use HTTP or HTTPS. Text is whitespace-collapsed,
emoji is stripped, and character/count limits are enforced server-side.

## Core widgets

The model-facing core widgets are `stat`, `chart`, `table`, `rows`, `timeline`,
`meter`, `person`, `chips`, `text`, `quote`, and `facts`. `custom` is reserved
for cases with no ready widget. A widget always expands into blocks before it
can reach the board page.

## Visual rules

- Every card has one job.
- Titles say what the card shows.
- Numbers include units and comparisons where available.
- Empty data is stated plainly.
- Tones are words: good, bad, attention, or neutral.
- Design colors come from light/dark tokens, never model output.
- Maximum board size is 12 widgets. Charts have five series; tables and lists
  have 50 rows.

## Tooling

Use `show` to replace or add widgets, `update` to change a widget by id, and
`remove` to remove it. Tool descriptions use a flat object schema; the server
validator is authoritative.

## Adding a widget

1. Add a validator and any forgiving near-miss mapping.
2. Add a recipe that expands the widget into existing blocks.
3. Add one realistic sample.
4. Add a focused validator/recipe test.
5. Run the full style guide to check light and dark presentations.

## Tap-to-ask

Cards may expose at most two short questions. Taps send marked questions back
to the agent and can never approve consequential tools or create memories,
reminders, or schedules.

## Desktop floating board

Launching JARVIS with `python desktop_app/shell.py` starts a small Tkinter
window alongside the PWA. It polls the same authenticated board endpoint,
appears when widgets are present, and updates when they change. Closing it
hides the window; a later board update brings it back. The companion displays
data only and has no approval controls.

Tkinter is part of Python's standard library, but some Linux installs package
its native Tk runtime separately. On Debian/Ubuntu, install the matching
`python3-tk` system package if the floating window reports that Tk cannot load.

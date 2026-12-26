# Mode switching

A visitor clicks the right or left arrow to move to the next or previous interactive mode; the title shows the current mode.

## Sub-features

- `mode-next` advances to the next mode.
- `mode-prev` goes back.
- `mode-wrap` wraps around the list.

## How to get to it (user POV)

- Click the right arrow or left arrow beside the card.

## Driving it with verify-web

- `$V browser goto /`; `$V browser text '#modeTitle'` (before; the page auto-advances once on load, so it starts at `Neumorphic Sound Maker`); screenshot `mode-01-loading`.
- `$V browser click 'button.arrow-right'`; `$V browser text '#modeTitle'` changed; screenshot `mode-02-next`.
- `$V browser click 'button.arrow-left'`; title returns to the loading title.

## Gotchas

- Some modes start timers or games; wait for the title to settle before reading it.

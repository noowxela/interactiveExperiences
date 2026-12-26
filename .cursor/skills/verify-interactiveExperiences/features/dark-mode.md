# Dark mode toggle

A toggle switches the page between light and dark neumorphic themes.

## Sub-features

- `dark-on` enables dark mode.
- `dark-off` returns to light.

## How to get to it (user POV)

- Click the dark-mode toggle.

## Driving it with verify-web

- `$V browser goto /`; `$V browser eval "document.body.className"` (before); `$V browser click 'button.dark-mode-toggle'`; class changed; screenshots before/after.

## Gotchas

- Check which element carries the dark class with `browser eval` if `body` does not change.

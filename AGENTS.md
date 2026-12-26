# interactiveExperiences agent notes

Static site. See `.cursor/skills/verify-interactiveExperiences/SKILL.md`.

## Verification and guardrails

Before claiming a change is done, prove it with `.cursor/skills/verify-interactiveExperiences/SKILL.md` (evidence in `/tmp/verify-interactiveExperiences-evidence/`).

| Rule | Enforced by |
| --- | --- |
| Relative assets referenced by `index.html` exist | `node scripts/check-repo.mjs` (localRefs), run in CI |
| `index.html` parses as HTML and its inline scripts have no syntax errors | `scripts/check-repo.custom.mjs`, run in CI |
| Do not modify `.github/workflows/static.yml` (Pages deploy) unless the deploy changes | review only |

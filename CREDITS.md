# Credits & attribution

This project is a **fork/derivative of The Roving Office** by Atlassian.

- Upstream: The Roving Office — https://github.com/atlassian-labs/roving-office
- Copyright (c) 2026 Atlassian US., Inc.
- Licensed under the Apache License, Version 2.0 — see [`LICENSE`](LICENSE).

The original source code is covered by Apache-2.0. See [`NOTICE`](NOTICE) and
[`THIRD_PARTY_NOTICES.txt`](THIRD_PARTY_NOTICES.txt) for the upstream notices,
which are retained here as the licence requires.

## Changes made in this fork

1. **Characters turned into cats.** Cat ears and a tail were added to the agent
   figures, and the colour palette was changed to natural cat-fur tones. The
   underlying animation (walking, sitting, working) is unchanged.
   - Files: `src/agents/Agent.js`, `src/agents/colour.js`

2. **Third-party brand marks removed.** The Apache-2.0 grant does **not** cover
   the brand artwork in the upstream repo (see `NOTICE`). Those marks were
   removed on fork and replaced with neutral, in-house placeholder shapes:
   - Atlassian "ace" and Rovo standees → neutral diamond/hexagon
     (`src/scene/standees.js`, `src/rovo-mark.js`)
   - Rovo / Claude / Codex source-picker tiles → neutral in-house glyphs
     (`src/ui/marks.js`)
   - Jira logomark on the kanban board → neutral three-bar glyph
     (`src/scene/kanban.js`)

   Product names used as plain text identify the corresponding products and
   nothing more. This project is not affiliated with, endorsed by, or sponsored
   by Atlassian, Anthropic, OpenAI, Anysphere, or the OpenClaw Foundation.

3. **Previous prototype archived.** An earlier single-file HTML office is kept
   under [`archive/`](archive/) for reference.

## Trademark note

If you redistribute this repository further, the upstream brand permissions do
**not** travel with it. The neutral replacements above contain no third-party
trademarks. The OpenClaw mark (MIT-licensed) is retained with its notice in
`THIRD_PARTY_NOTICES.txt`.

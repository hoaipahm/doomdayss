# Crownfall Nexus - Version 1

Preserved on December 17, 2026, before the planned game-mechanics redesign.

## Play and download

- [Play the preserved Version 1](https://hoaipahm.github.io/doomdayss/v1/).
- [Download the standalone game](https://github.com/hoaipahm/doomdayss/releases/download/v1.0.0/Crownfall-Nexus.html).
- [Browse the complete Version 1 source](https://github.com/hoaipahm/doomdayss/tree/v1.0.0).
- [Latest main version](https://hoaipahm.github.io/doomdayss/).

The standalone HTML includes game code, artwork, fonts and Three.js. Download it
and open it in a browser with WebGL 2. Audio starts after the first interaction.
Progress stays on the device and browser origin; use the in-game JSON backup
before moving between the main site, the V1 site and the downloaded HTML.
The main site and `/v1/` share the same browser origin and currently share local
storage. A future mechanics redesign should use new storage keys or an explicit
migration so it does not overwrite V1 saves. Keep an exported JSON backup.

## Preservation and further improvements

`v1.0.0` is the immutable release tag for this snapshot. Do not move this tag
when changing mechanics. The Pages workflow always copies the standalone game
from this tag into `/v1/`, even when the game on `main` changes.

`version/1` is the maintenance branch for future improvements to the original
mechanics. Work on this branch in a separate clone or worktree when `main`
contains unfinished changes. The archived `/v1/` page remains the original
`v1.0.0` snapshot until an explicit later V1 release updates its pinned tag.

Future mechanics redesigns can continue on a new feature branch from `main`.
Keep the V1 checkout and `/v1/` artifact-copy steps in the deployment workflow.

## Included baseline

- Three-lane runner, 21 playable heroes, Dark Strange and The Void forms.
- [Roster identities and skill rework](ROSTER-REWORK.md).
- [Run tempo, boss recovery and optional combat hints](RUN-TEMPO.md).
- [Skill handbook](SO-TAY-KY-NANG.md).
- Offline packaging, automated gameplay, UI, audio and visual checks.

To verify a checkout, use Node.js 22 or newer, run `npm ci`, `npm run build`,
`npm run check:syntax` and `npm test`. Install Playwright Chromium or set `CHROME`
to an installed Chromium browser. Automated regression coverage does not
replace human balance testing or performance tests on physical phones.

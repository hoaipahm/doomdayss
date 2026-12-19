# Crownfall Nexus - Version 1

Preserved on December 17, 2026, before the planned game-mechanics redesign.

## Play and download

- [Download the standalone game](https://github.com/hoaipahm/doomdayss/releases/download/v1.0.0/Crownfall-Nexus.html).
- [Browse the complete Version 1 source](https://github.com/hoaipahm/doomdayss/tree/v1.0.0).
- [Latest main version](https://hoaipahm.github.io/doomdayss/).

Download the HTML and open it in a browser with WebGL 2. Export a JSON
backup before switching between the hosted game and a local file.

GitHub Pages publishes only the game from main at the site root. The original
snapshot remains available through the release tag and maintenance branch.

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

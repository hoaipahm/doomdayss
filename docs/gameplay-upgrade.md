# Nexus gameplay upgrade

Open the Doom sigil in the top toolbar to enter **Điện Latveria / Sanctum of Doom**. It pauses an active run and exposes Settings, Training, Build, Challenges, and Data. Closing the sanctum leaves the run paused so the player can resume deliberately.

The sanctum uses the four supplied throne, cathedral, stained-glass, and legacy artworks. Each section has a corresponding architectural scene; thumbnails and View Artwork expose all four complete images. Optimized WebP copies are embedded in the offline HTML. Original supplied files remain unchanged. Functional controls use black stone, etched metal, aged brass, and restrained emerald rather than a generic dashboard layout.

Vietnamese UI headings use complete Manrope glyphs rather than mixing missing Cinzel accents with a system font. Manrope's real 400/500/600/700 weights and Vietnamese/Latin/extended subsets are embedded; Cinzel remains the Latin display face. The interface also adds moving black/emerald sigils, atmospheric rune fragments, hover/focus responses, and hero-selection seals outside combat. One 2D canvas is capped at 620,000 pixels and 30 FPS (20 FPS on mobile; Low uses 360,000 pixels and 15 FPS). It stops scheduling animation and releases its backing surface when combat starts. Reduced motion renders a static seal; the separate atmosphere switch disables it entirely.

## Player features

- **Settings:** Automatic/Low/Medium/High graphics, readable combat, reduced motion, camera motion, swipe sensitivity, touch button size, and independent music/effects volume. Changes apply immediately and persist when browser storage is available.
- **Training:** Six action-based stages use real movement, jumping, blocking, dodging, E-F-Q combinations, and Doom's R. The player cannot lose HP. Training can be skipped/replayed and does not write combat records, achievement progress, mission progress, or run statistics. It restores the previously selected hero on exit. It is also accessible through How to Play.
- **Readable combat:** Explicit left/center/right boss-lane warnings and reduced bloom. Signature effects, including Doom's summoning rings and obsidian emerald pillars, remain present.
- **Relic builds:** Legion, Counter, Aerial, and Elemental paths activate a one-time synergy when two different matching relics are owned. Draft choices favor an existing path without guaranteeing it. Legion Pact is offered only to Doom. Singleton relics never reappear; Renewal remains available when other upgrades are exhausted. Build shows combined modifiers and individual relic descriptions.
- **Challenges:** Three rotating daily tasks use the device's local calendar day. Daily claims award collectible Laurels. Three permanent contracts unlock equipable nameplates and titles. Claims are explicit, cannot repeat, and do not modify combat strength.
- **Data:** Device-local game opens, runs started, active play time, recent outcomes, defeat causes, and average abandonment time. The latest 100 run summaries are retained; existing Chronicle history retains its separate 60-run limit. Interrupted runs are marked abandoned at the next launch.
- **Portable saves:** Export a versioned JSON containing records, achievements, challenges, selected hero/realm, language, and settings. Import validates keys, types, size, and history before showing a preview. Confirmation replaces the included save set and reloads the game. Import is unavailable during an active/paused run. Failed writes attempt to restore the previous save set; storage permission or capacity errors are shown.

## Data boundaries

The public Hits badge counts page visits. Nexus Station statistics describe only the current browser and start when this upgrade is enabled. Historical website-wide sessions cannot be reconstructed from that badge. This release adds no account, cloud synchronization, server-side leaderboard, or remote gameplay analytics. A portable save transfers progress manually; it does not resume an interrupted combat simulation.

No personal identifiers or gameplay telemetry are transmitted by the new profile system. All new modules work in the standalone offline HTML. Hot gameplay metrics are batched before writing storage; checkpoints, rewards, export, and page exit flush state. Restoring a backup suspends outgoing profile writes so the previous session cannot overwrite restored progress during reload.

## Verification and release

Use Node 22 or later:

```powershell
npm ci
npx playwright install chromium
npm run check:syntax
npm run build
npm test
```

Set `CHROME` to a compatible local Chromium executable if Playwright's browser is unavailable. The release suite runs four Node checks and seven browser checks, covering save validation/rollback, mission claims, training, actual relic damage/healing, responsive station tabs, actual Vietnamese font use, outside-only animation budgets, offline controls, 441 combat pairings, the Hell Cycle, independent audio levels, and visual references.

GitHub Pages deployment runs the same checks before uploading the site. Any failure blocks publication. Browser images are retained as workflow artifacts for 14 days.

### Visual reference review

Approved references cover Doom's Legion and Ward, Strange's Mirror, and Sentry's Void. The reference PNG is for human inspection; the automated check compares deterministic rendered RGB tile measurements with a tolerance for minor platform differences. It is not a pixel-perfect guarantee for all heroes, timings, phones, or GPUs. The dedicated Doombot geometry/palette test additionally checks 72 configurations.

To intentionally replace references after reviewing the rendered change:

```powershell
$env:UPDATE_VISUALS='1'
node tests/browser/visual-regression.cjs
Remove-Item Env:UPDATE_VISUALS
```

Review both PNGs and measured references in `tests/visual/`. Never regenerate references merely to hide an unexpected failure. The normal release command never updates references.

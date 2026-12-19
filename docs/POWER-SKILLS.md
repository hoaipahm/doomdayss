# Hero power signatures

Iron Man, Hulk, Thor, Knull and both Sentry forms have authored Q/E/F/R effects in `src/effects/power-signatures.js`. The model viewer and gameplay use the same renderer and normalized contact clock. The existing gameplay damage, cooldowns, transformations and resource costs remain authoritative.

| Hero | Q | E | F | R |
| --- | --- | --- | --- | --- |
| Iron Man | Repulsor iris, plasma core, compression rings and target sparks | Staggered armor fragments with blue repair seams | Foot-mounted exhaust cones, expansion rings and ground pressure | Palm-to-reactor charging, braced torso, thick Unibeam and cooling exhaust |
| Hulk | Shoulder wind-up, closing palms, expanding air fronts and lifted dust | Gamma filaments converge on the hands with restrained body arcs | Launch fractures, displaced rubble and ascending pressure streaks | Grounded double-fist contact, dark fissures, gamma edges and traveling ground waves |
| Thor | Mjolnir charge, spinning electrical rings and branched discharge | Open storm wall, grounded conductors and a clear head silhouette | Raised hammer, storm slipstream and electrical lift | Sky-to-hammer conduction, dominant sky strike, lateral afterstrikes and ground pressure |
| Knull | Sword-mounted opaque slash with a crimson cutting edge | Thick, veined tendrils grow from the ground into an open guard | Layered symbiote membranes and wing struts | Horned dragon crown behind the body with eyes, teeth and rising tendrils |
| Sentry | Compressed palm corona and a focused golden beam | Molecular fragments converge into a reconstruction shell | Staggered sonic fronts and narrow golden contrails | Golden corona tears into opaque Void strands |
| The Void | Fibrous grasp and inward target erasure | Interwoven dark guard strands | Solid shadow clefts with narrow, muted edges | A golden dawn crown breaks out of the darkness |

Iron Man, Thor and Knull have additional hip loading, shoulder lead and asymmetric recovery poses. Hulk retains the measured palm spacing for Thunderclap and level fist contact for World Breaker. Mjolnir's model-viewer trail follows the actual thrown model, including its longer outbound and return arc. Unibeam starts at the modeled reactor rather than a generic chest point.

## Sound

Each of the 24 casts has a synthesized material-specific wind-up, contact transient and tail in `powerCast` in `src/sound.mjs`. Iron Man uses servo/capacitor/plasma layers; Hulk uses palm cracks, pressure and rock; Thor uses metal resonance and delayed thunder; Knull and The Void use fibrous tension and low resonances; Sentry uses rising harmonics and compressed air. Dawn returns to the golden voice. Contact transients use the same physical contact time as the animation.

## Rendering constraints

Effects share the existing world-space geometry buffer. Large generic spell overlays are disabled for these kits so they do not obscure the new silhouettes. Target-row marks follow road movement. Small screens and reduced motion use fewer strands, rocks and lightning subdivisions. Reduced motion also retains the existing gain and motion settings.

## Verification and review artifacts

- `node tests/unit/cast-details.cjs`: 2,208 effect/rig samples and 368 hostile-attack samples; finite geometry, bounded buffers, clap spacing and fist contact.
- `node tests/browser/power-skills.cjs`: 24 desktop keyboard casts, 20 ultimate animation beats, 48 touch casts at 390/320px, and 48 gameplay casts across normal/reduced motion. It writes `dist/power-skills/contact-sheet.png` and `ultimate-beats.png` for visual review.
- `node tests/browser/power-audio.cjs`: renders all 24 mixes, checks signal levels and clipping, and writes `dist/power-skills/sound-preview.wav`. The file plays Iron Man, Hulk, Thor, Knull, Sentry and The Void in that order, Q/E/F/R every three seconds.
- `node tests/audio/voiceprints.cjs`: compares 4,186 pairs across the entire roster for distinct sound envelopes and spectra.
- `npm test`: includes the two new browser checks alongside the existing release checks. On this workstation, set `CHROME` to the installed Brave executable before running browser tests.
- `npm run build`: produces the standalone `Crownfall-Nexus.html`.

Screenshots use software WebGL for repeatable review. They do not establish physical GPU frame rate or speaker/headphone playback quality.

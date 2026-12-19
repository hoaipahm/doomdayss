> Historical release notes. For Runner 03, see the [current roster matrix](CROWNFALL_IMPLEMENTATION_STATUS.md). Strange now uses Winds of Watoomb. Dark Strange opens a rift.

# Roster identity rework

The rework applies to the 20 playable heroes other than Doctor Doom. Doom's kit,
summons, resource requirements, damage and emerald effects are preserved.
Existing swing, flight, animation and resource systems remain the foundation.

## Priority changes

- Doctor Strange: Q/E/F each generate a seal, capped at three. Hold R for 450 ms
  and complete a 650 ms ritual to enter Darkhold. E is Crimson Bands of Cyttorak,
  a damaging bind rather than a shield. Tap R for Images of Ikonn: 108 lightweight
  illustrated echoes at high quality, 24 in low/reduced mode, with staggered
  orange lightning volleys and eight follow-up damage ticks over four seconds.
  The echoes are batched silhouettes, not 108 fully articulated character rigs.
- Dark Strange: saturated violet filaments over opaque black smoke; soul drain
  lasts four seconds and reduces incoming damage by 50% without creating shield
  points. Dreamwalking lasts six seconds, echoes Q at 90%, empowers soul drain,
  and detonates on swap. Charged Q deals 170 base damage; Incursion starts at 440.
- Thor: Mjolnir catches one hit during a 1.1 second counter window. R creates
  a five-second storm with ten follow-up strikes, empowered by stored charges.
- Knull: All-Black tears three rows, seeds a nest and inflicts three bleeding
  ticks. Black tendrils surround the sword and the caster. E binds enemies;
  consuming a nest strengthens its damage and crowd control.

## Combat identities

| Hero | Defense / resource | New or strengthened payoff |
| --- | --- | --- |
| Captain America | Physical vibranium shield, timed counter | Rally refunds Charging Strike |
| Black Panther | One timed kinetic absorption | Release marks targets and refunds Q/F |
| Iron Man | Nanite repair spends reactor cells | Airborne/charged target locks feed Unibeam |
| Hulk | Rage-funded recovery | World Breaker produces three aftershocks |
| Thor | Single-hit Mjolnir counter, storm charges | Sustained thunderstorm and longer flight |
| Doctor Strange | Three seals, damaging bands, portal return | Ikonn army; accessible Darkhold transition |
| Thanos | Reality transmutation and six distinct stones | Rewrite clears objects and interrupts without granting a shield |
| Solar Regent | Overflow healing grows a feather | Feathers fuel a three-second eclipse burn |
| Storm Oracle | Astral phasing and safe-lane vision | Omens fuel three follow-up starfalls |
| Iron Colossus | Metal body reduces damage by 65% | Charge creates faults; ultimate refunds cooldown time and aftershocks |
| Ghost Rider | Vengeance brand retaliates when struck | Sins fuel a three-second soul burn; motorcycle preserved |
| Moon Knight | Lunar restoration advances a phase | Full moon refunds Q and summons three following crescents |
| Knull | Nest-consuming tendril bind | Living Necrosword bleeds; dragon swarm remains |
| Venom | Hunger-funded metabolism | Devour heals and refunds Predator Pounce |
| Spider-Man | Spider-Sense and swing momentum | Web Blossom cocoons targets and follows with three kicks |
| Magneto | Polarity prison gathers metal | Three orbital debris impacts; longer magnetic flight |
| Wolverine | Interruptible fast healing and delayed regeneration | Marked claw attacks bleed; five-second frenzy empowers the bleeding |
| Loki | Two expendable decoys and recorded enemy damage | Story ultimate stops time and leaves a fresh decoy |
| Ultron | Drone-consuming reconstruction and lethal-hit backup | Tap for five-second execution; hold to trade sustained fire for a sacrifice burst |
| Sentry / The Void | Molecular renewal builds Stability; Void binds | Stability controls transformation; no generic E shield in either form |

Shared utility such as healing is retained where appropriate. Resource costs,
timing, attack geometry and follow-up interactions distinguish the kits.
Solar Regent, Storm Oracle and Iron Colossus are the project's existing aliases;
this document does not assert they are official Marvel character names.

## References and adaptation boundaries

All supplied image references were reviewed. Strange's layered orange circles,
high collar, casting hands and duplicate formations informed the effect work;
the Doom artwork remains a visual benchmark, not a request to alter Doom.

- [Licensed Doctor Strange pack rules](https://images-cdn.fantasyflightgames.com/filer_public/6c/40/6c4068b6-00ee-4060-9855-335b826de33d/mc08_doctor_strange_rulesheet.pdf)
  confirm the spell names Images of Ikonn and Crimson Bands of Cyttorak.
- [Marvel HQ: Magneto](https://www.youtube.com/watch?v=-TBn2ekT3SM)
  describes control of metal, electromagnetism and flight.
- [Licensed Knull and Venom figures](https://consumercare.hasbro.com/en-us/product/marvel-legends-series-spider-man-60-th-anniversary-marvel-s-knull-and-venom-2-pack-6-inch-action-figures-5-accessories/88392285-E108-4A7D-A906-7563BF1C6143)
  identify All-Black the Necrosword and its King in Black inspiration.
- [Thor overview](https://en.wikipedia.org/wiki/Thor_%28Marvel_Comics%29)
  describes Mjolnir, weather and lightning control.

Marvel's main character profile pages were inaccessible through the research
tool. Licensed material and the available reference pages were used instead.
Cooldowns, numerical damage, transformation access, bleed and tick counts are
Crownfall design choices. This is not a claim that every animation or game rule
is an exact reproduction of a specific comic panel.

## Verification

Run `npm run build`, `npm run check:syntax`, and `npm test`. Browser tests accept
`CHROME` as the path to an installed Chromium browser. `tests/browser/roster-rework.cjs`
checks all 84 base casts, resource-based defenses, Darkhold access, life drain,
periodic damage, bleeding, control and run-reset cleanup, and writes rendered
desktop/mobile evidence to `dist/roster-rework/`.

`tests/unit/cast-details.cjs` checks combined effect geometry for finite data and batch
overflow. `tests/browser/verify.cjs` retains the 441 matchup simulation and Doom checks.
These automated simulations are regression coverage, not human balance testing.
Desktop browser emulation does not establish performance on physical phones.

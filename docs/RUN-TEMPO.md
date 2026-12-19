# Run tempo and combat guidance

Normal runs now have a short, readable acceleration curve instead of relying on a long distance ramp and a completed twenty-boss cycle. `src/tempo.js` owns a simulation-time controller with bounded acceleration and deceleration. The HUD shows the current pace relative to the starting speed.

- Uninterrupted running starts at 9.2 world units per second and reaches approximately 14.9 after thirty seconds. Long-run growth is bounded.
- Boss entry resets the encounter ramp and creates a five-second recovery beat. Speed eases down rather than jumping instantly. It then builds through the fight, with a further phase-two increase.
- Boss defeat gives three seconds of recovery. An actual world change gives four seconds. Pause does not advance these clocks; restarting a run resets them.
- Practice and guided training retain their established fixed speed. Skill cooldowns and boss timers remain in simulation seconds.

## Boss attack phrases

In normal runs and Boss Rush, future rows use a four-beat attack phrase. Phase one uses target intervals of 1.12, 0.96, 1.08 and 2.15 seconds; phase two uses 0.82, 0.72, 0.90 and 1.90 seconds. The fourth interval provides breathing space. A minimum thirteen-unit row separation keeps fast changes readable at lower speeds. Existing queued rows are preserved, so attacks never teleport closer when the phase changes. Lane targeting retains at least one safe lane.

## Optional guidance

Open the Doom settings button and toggle **Gợi ý trong trận · khiên E, cơ động F và đỡ hoàn hảo** / **Combat hints · E defense, F mobility and perfect guards**.

The setting defaults on, persists on the device, and is included in settings backups. It is independent of the danger-lane/readable setting and the guided training mode. Turning it off hides the guide immediately.

The guide introduces E/F during the first twelve seconds and then appears only for an approaching boss strike targeting the current lane. It checks the current hero/form and cooldowns. Healing E is not labeled as a shield; flight, leap and dash are distinguished. Lightning warnings do not recommend flight. During formal training, the existing training coach owns the instructions.

The existing perfect guard window remains 0.38 seconds plus any relic bonus. A successful guard must actually absorb damage to receive perfect-guard credit; the reward includes points and cooldown reduction. Normal late blocks still work without the perfect reward.

## Verification

- `node tests/unit/tempo.cjs`: acceleration, boss/scene recovery, reset, 30/60/144 FPS consistency, attack phrases, capability-aware hints and setting validation.
- `node tests/browser/tempo-ui.cjs`: real update-loop acceleration, boss entry/phase two, perfect versus late guard, setting persistence, hero-specific guidance, fixed practice speed, and layouts at desktop, 390px, 320px and short landscape.
- `node tests/browser/sanctum-clock.cjs`: a delayed animation callback after a settings refresh cannot produce negative gradient radii or negative burst ages. This guards the settings/resize flow when shader work delays a frame.
- Review captures: `dist/tempo/desktop.png`, `390.png`, `320.png`, `740.png`.
- `npm test` includes both new checks and the existing gameplay, offline, UI, audio and VFX regressions. `node build.cjs` updates the standalone HTML.

The long-run regression checks completion of all twenty bosses, ten worlds and all enemy types, with a bounded simulation time. It no longer assumes that the full route must finish in exactly 690 seconds. In the measured local progression probe, 690 seconds reached eighteen bosses; the full route completed at approximately 776 seconds and 11,592 meters. The coverage requirement is preserved while allowing the requested boss/scene recovery beats.

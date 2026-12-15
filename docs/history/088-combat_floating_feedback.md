# 088 — Combat floating feedback

**Commit:** 3d419ec · · *Combat floating feedback*

## What was done

- **Battle view** — Floating numbers above HP bars during playback: **red** damage (on the defender’s bar), **green** heals on the character; numbers float upward from the bar center with light horizontal jitter when many hits stack.
- **Critical hits** — Larger type, faster rise, brief shake, and stronger glow (still red).
- **Playback** — Numbers spawn when the battle clock crosses each event’s `at` time; events that already passed before opening the battle page are not replayed as pops. Float layer clears when the active fight index changes (dungeon chains).
- **Lib / hook** — `getCombatFloatingTextsFromEvent`, `useBattleCombatFloatingTexts`; respects `prefers-reduced-motion` (fade-only).
- **Docs** — Removed shipped plan `docs/plans/006-combat-floating-feedback.md`; updated plans index and v1-plans combat feedback.

## Outcome

Combat is easier to read while watching fights; crits and heals feel more game-like without changing simulation or events.
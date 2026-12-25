# 098 — Channeling combat skills

**Commit:** `1cf3e18` · Sat Dec 26, 2026 · *Add channeling spells to combat and the battle HUD.*

## What was done

- **Channel rotation** — Loadout channeling spells start like casts, keep the caster busy for the full duration, and respect cooldown when one is set. Slot priority still applies, so a channel in a later slot waits until earlier skills are unavailable.
- **Ticks** — A channel with duration and `tickCount` deals damage at even intervals, with the last tick at the end of the channel. Other skills cannot start while the channel is active. If the target dies mid-channel, remaining ticks stop.
- **Battle HUD** — The cast bar drains from full to empty while a channel is in progress and shows the skill name.
- **Resume** — Mid-fight reconcile restores remaining channel ticks from the event timeline.

## Outcome

Blizzard, Whirlwind, and other config channels now work in queued fights alongside casting spells, physical attacks, and DoTs, and the battle page shows the reverse channel bar.

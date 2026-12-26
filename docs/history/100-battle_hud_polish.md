# 100 — Battle HUD polish

**Commit:** `189657e` · Sat Dec 26, 2026 · *Polish battle HUD cast bar, effects row, and skill tooltips.*

## What was done

- **Cast bar** — Each cast or channel resets the fill instantly (WoW-style, no shrink animation). The bar and spell name stay hidden while idle but reserve space so the loadout does not jump. Only the spell name appears above the bar (no “Cast” / “Channel” labels).
- **Status effects** — DoT and buff/debuff icons on each combatant share one horizontal row with horizontal scroll when needed, instead of wrapping to multiple lines.
- **Skill tooltips** — Loadout slots and active effect icons use the same hover tooltip panel as the Skills page.
- **Docs** — Updated `docs/features/02-skills.md` and `docs/features/03-tasks.md` for battle view behavior.

## Outcome

The battle sub-page reads cleaner during repeated casts and busy fights, and hovering combat icons shows full skill details without leaving the fight.
# 124 — Portraits in character, battle, and shop

**Commit:** · Tue Dec 29, 2026 · *Add character, battle, and shop portraits with skins config; remove plan 004.*

## What was done

- **Character screen** — Class **portrait** in the equipment center (`classes.yaml` `image`); **mount** slot on the bottom row with main/off hand.
- **Skins** — `skins.yaml` + parser/loader (id + image only; geared mage skin stubbed for later unlock UI).
- **Battle** — Portraits above combatant names on `BattlePage` (class image for the player; `monsters.yaml` `image` per fight, including dungeon chains).
- **Shop** — Merchant portrait above the stock grid (`shops.yaml` `image`).
- **Assets** — PNGs under `public/assets/characters/`, `monsters/`, and `merchants/`.
- **Docs** — Feature docs updated; shipped **plan 004** removed from `docs/plans/`.

## Outcome

Players see class art on Character, both fighters in battle, and the merchant in the shop. Skin unlock/selection and place scene art remain future work.
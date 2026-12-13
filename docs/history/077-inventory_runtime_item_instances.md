# 077 — Inventory runtime item instances

**Commit:** `051f98c` · Sun Dec 13, 2026 · *Store runtime item instances in inventory and document future plans.*

## What was done

- **`cloneItem` / `instantiateItemFromTemplate`** — Create inventory-ready copies from config templates at add time (drops, crafts, starter inventory, equips).
- **Slot shape** — Inventory and equipment slots hold **`item: Item`** (equipment includes live `gems` / `enchantment` on the object); removed **`equipmentCustomization`** and config merge helpers.
- **Redux** — `inventorySlice` and character equip/unequip pass full **`EquipmentItem`** instances; upgrade gem/enchant mutations edit the slot’s item in place.
- **UI** — Inventory, character equipment, and Upgrade read **`slot.item`** directly.
- **Tests** — `test/helpers/inventoryTestFixtures.ts`; updated slice/lib tests; removed obsolete resolve/effective-equipment tests.

## Player impact

Same visible behavior (equip, upgrade, tooltips, stats). Internally each inventory/equipped piece is a real item object; config is used when **creating** items and when resolving **gem/enchantment template** bonuses by id on socketed gear.
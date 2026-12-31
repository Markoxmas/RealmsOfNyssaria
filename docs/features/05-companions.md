# Companions

Route: `/companions` (legacy `/mounts` redirects here).

## Overview

- User opens **Companions** from the main navigation.
- **Pets** and **Mounts** tabs share one page.

## Pets tab

- **Owned pets** appear in a scrollable list on the left; **click** a pet to preview it below the slots, or **drag** it into one of **three active companion slots** on the right.
- Pets already placed in a slot stay in the roster but appear dimmed.
- Click a pet in the list or in an active slot to show its **image**, **name**, **companion type** (buff or gatherer), and **description** in the panel below the slots.
- Dragging between slots rearranges or swaps assignments; dropping on the slot bar fills the first empty slot.
- Redux tracks **`ownedPetIds`** and a three-slot **`loadout`**. Until persistence loads a save, **every configured pet is owned** for testing. Pet assignment tasks (buffing, collecting while you work) are not implemented yet.

## Mounts tab

- Same behavior as before: **owned mounts** list on the left, **detail** (image, name, speed bonus text) on the right when selected.
- Redux **`ownedMountIds`**; mounts still apply automatically during map travel. See [Map](04-map.md) and [Tasks](03-tasks.md).
- When **`persistEnabled`** is `true`, owned mount ids and pet ownership/loadout are saved to `localStorage` with other slices. Older saves without a pets block still start with all pets owned and an empty pet loadout.
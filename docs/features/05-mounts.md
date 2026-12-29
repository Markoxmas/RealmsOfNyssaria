# Mounts

Route: `/mounts`.

## Overview

- User opens **Mounts** from the main navigation.
- **Owned mounts** appear in a scrollable list on the left; selecting a name shows that mount on the right.
- Detail shows the mount **image**, **name**, and an info box with the **speed increase** percent. Specialist mounts also name the **terrain** (sea and mountain mounts note that they unlock crossing those terrains). **General** mounts state the percent only (no grass/swamp/road list); full rules are in [plan 003](../plans/003-map-travel-terrain-and-pathfinding.md).
- Redux tracks **`ownedMountIds`**; new mounts are added later via `mountUnlocked` (shop, quests, etc.). Until persistence loads a save, **every configured mount is owned** for testing.
- When **`persistEnabled`** is `true`, owned mount ids are saved to `localStorage` with other slices. Older saves without a mounts block still start with all mounts owned.
- Mount travel bonuses on the map queue are **not wired yet** (config + catalog UI only).
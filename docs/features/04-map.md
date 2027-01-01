# Map

Routes: `/map`, `/map/:partId/place/:row/:col` (activities at a location), `/map/:partId/place/:row/:col/shop` (merchant shop).

## World map

- User sees the **current map part** name and its position in the **world grid** (e.g. part 1,1 of N×N).
- The default world is a **2×2** of illustrated parts: **Verdant Marches**, **Saltmere Reach**, **Kingdom of Kings**, and **Sunscar Wastes**.
- User sees the **tile artwork** for that part and **place markers** on the grid. Each marker sits on its landmark sprite (hut, castle, mine, palms, dock, lighthouse, tent, skull, and so on). Roads link the four parts; forests, coast, desert, mountains, water, and buildings fill the rest of each part.
- **Show terrain** toggles a semi-transparent color overlay on each tile (same hues as the map builder: road, grass, desert, swamp, sea, mountain, object). Landmarks stay visible on top; click again to hide.
- When the character is in the **map part you are viewing**, a **green dot** marks their **tile position** within that part (starter: Palm Forest on Verdant Marches). During **travel**, the marker **steps tile-by-tile** as each full square of travel time elapses, and a **green path line** shows the remaining A\* route (half a tile from you, then full segments through tiles ahead; the line shortens as you move).
- User can move to **adjacent parts** with **up / down / left / right** controls when those neighbors exist; disabled arrows when blocked by grid edge or empty cells.
- Moving to a new part **updates saved map position** in game state.

## Selecting a location

- User **clicks a place dot** on the map to open that location’s **activity** screen (including when the **green “you are here” dot** is on the same tile).
- Places include **Palm Forest** (woodcutting + shop), **Pine Hollow** and **Tidewatch** (woodcutting), **Oasis Camp** (woodcutting), **Monkey's Hut** (monkeys), **Pirate Cove** (pirates), **Highmarket** (shop), **Castle of Dungeons**, **Sandstone Mine**, and **Skull Sanctum** (dragon boss).
- Starting an activity **away from the character’s current (or queued) position** queues **travel** on the Tasks screen first; travel time is the sum of terrain costs along the shortest-time path, including mount bonuses.
- If the place cannot be reached with the owned mounts, the place screen shows that message and hides activity controls.

## Location activities (place screen)

- User sees the **location name** and can return **back to the map**.
- Activities depend on config for that tile; sections appear only when content exists:

### Monsters

- User sets **how many** of each available monster to fight and **starts** a battle task (redirects to Tasks queue).

### Boss

- User can queue a **boss fight** task when a boss is configured at this place.
- Each boss has a **grid-aligned respawn interval** in config (`respawnInterval`: `hour` or `day` plus `amount`, e.g. every 1 hour). Intervals are anchored to **`scheduling.rootDay`** in `game.yaml` (local midnight on that date).
- You get **one credited kill per interval**. After a kill, the place shows a countdown until the **next interval boundary** (not “defeat time + duration”).
- If a fight **starts** in one interval and the kill lands after the boundary, it still counts for the interval when the fight started—you can queue again right away in the new interval.

### Dungeons

- User can queue a **dungeon** run (sequential monster chain) when dungeons are listed here.

### Shop

- When the place lists a shop, user sees a **Shop** section with the **merchant name**.
- **Open shop** shows the merchant **portrait** (from `shops.yaml` `image`) above the stock grid (rows and columns from the shop config).
- Each slot shows the rolled item icon and the **gold cost** under the slot, with the same gold marker used for the inventory gold balance. The cost is **white** when the player has enough gold and **red** when they do not.
- Stackable offers can sell more than one unit; the slot shows that **amount**. Unstackable gear is sold as 1.
- User **selects** a slot, then clicks **Buy**. Buy stays disabled until a slot is selected.
- Buying spends the gold cost, adds the offered amount to inventory, and marks the slot **Sold**. A sold slot cannot be bought again until the shop refreshes.
- Stock rerolls automatically when the shop’s refresh date is due (daily, weekly weekday, or the 1st of the month).
- **Force refresh shop** rerolls every slot immediately so randomness can be checked.

### Gathering (professions)

- For each gathering profession tied to this place, user sets amounts per **unlocked** gather item (gated by profession level).
- Locked items show as unavailable until profession level is high enough.
- User **starts** gather tasks and is sent to the Tasks queue.

- User sees a **no activities available** message when the location has no configured content.

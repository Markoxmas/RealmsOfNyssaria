/**
 * Set to `true` to hydrate Redux from localStorage and save slice updates there.
 * When enabled, the save includes character (gear, map location, HP/EXP/resources),
 * inventory (gold + runtime items), professions, skills, settings, tasks, quests,
 * bosses, shops, and map UI selection.
 * Leave `false` while developing so you can refresh without restoring a prior session.
 */
export const persistEnabled = false

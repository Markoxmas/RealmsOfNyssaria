/**
 * When `true`, a fresh character starts at level 119 with EXP set so three Monkey kills
 * (30 EXP each) reach max level. Turn off for a normal level-1 start.
 */
export const starterNearMaxLevelEnabled = false

/** Kill EXP from `monsters.yaml` monkey entry (for starter EXP tuning only). */
export const starterNearMaxLevelMonkeyExp = 30

/** Monkey kills assumed when tuning starter EXP toward the next level. */
export const starterNearMaxLevelMonkeyKillsToLevel = 3
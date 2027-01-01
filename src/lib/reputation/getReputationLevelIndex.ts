/**
 * Returns the highest level index whose threshold the player has reached.
 * `levelThresholds` must be strictly increasing with one entry per standing tier.
 */
export function getReputationLevelIndex(
  points: number,
  levelThresholds: readonly number[],
): number {
  let levelIndex = 0

  for (let index = 0; index < levelThresholds.length; index += 1) {
    if (points >= levelThresholds[index]) {
      levelIndex = index
    }
  }

  return levelIndex
}
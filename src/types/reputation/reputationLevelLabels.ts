/** WoW-style standing labels, index 0 = lowest (Hated) through 7 = Exalted. */
export const reputationLevelLabels = [
  'Hated',
  'Hostile',
  'Unfriendly',
  'Neutral',
  'Friendly',
  'Honored',
  'Revered',
  'Exalted',
] as const

export type ReputationLevelLabel = (typeof reputationLevelLabels)[number]

export const reputationLevelCount = reputationLevelLabels.length
import type { ReputationLevelLabel } from '@/types/reputation/reputationLevelLabels'

export type ReputationStandingProgress = {
  levelIndex: number
  levelLabel: ReputationLevelLabel
  points: number
  tierMinPoints: number
  tierMaxPoints: number | null
  pointsIntoTier: number
  pointsNeededForTier: number
  isMaxLevel: boolean
}
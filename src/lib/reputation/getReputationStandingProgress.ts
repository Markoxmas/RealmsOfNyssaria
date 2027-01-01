import { getReputationLevelIndex } from '@/lib/reputation/getReputationLevelIndex'
import { reputationLevelLabels } from '@/types/reputation/reputationLevelLabels'
import type { Reputation } from '@/types/reputation/reputation'
import type { ReputationStandingProgress } from '@/types/reputation/reputationStandingProgress'

export function getReputationStandingProgress(
  reputation: Reputation,
  points: number,
): ReputationStandingProgress {
  const { levelThresholds } = reputation
  const levelIndex = getReputationLevelIndex(points, levelThresholds)
  const tierMinPoints = levelThresholds[levelIndex]
  const isMaxLevel = levelIndex >= levelThresholds.length - 1
  const tierMaxPoints = isMaxLevel ? null : levelThresholds[levelIndex + 1]
  const pointsIntoTier = points - tierMinPoints
  const pointsNeededForTier =
    tierMaxPoints === null ? Math.max(0, pointsIntoTier) : tierMaxPoints - tierMinPoints

  return {
    levelIndex,
    levelLabel: reputationLevelLabels[levelIndex],
    points,
    tierMinPoints,
    tierMaxPoints,
    pointsIntoTier: Math.max(0, pointsIntoTier),
    pointsNeededForTier: Math.max(1, pointsNeededForTier),
    isMaxLevel,
  }
}
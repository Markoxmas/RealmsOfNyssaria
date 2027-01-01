import { parse } from 'yaml'
import { reputationLevelCount } from '@/types/reputation/reputationLevelLabels'
import type { Reputation } from '@/types/reputation/reputation'
import type { ReputationsConfig } from '@/types/reputation/reputationsConfig'

type RawReputationsConfig = {
  reputations?: unknown
}

function parseLevelThresholds(value: unknown, reputationId: string): number[] {
  if (!Array.isArray(value) || value.length !== reputationLevelCount) {
    throw new Error(
      `Reputation "${reputationId}" must define levelThresholds as an array of exactly ${reputationLevelCount} numbers.`,
    )
  }

  const thresholds: number[] = []
  for (const entry of value) {
    if (typeof entry !== 'number' || !Number.isFinite(entry)) {
      throw new Error(`Reputation "${reputationId}" levelThresholds must be finite numbers.`)
    }
    thresholds.push(entry)
  }

  for (let index = 1; index < thresholds.length; index += 1) {
    if (thresholds[index] <= thresholds[index - 1]) {
      throw new Error(
        `Reputation "${reputationId}" levelThresholds must be strictly increasing.`,
      )
    }
  }

  return thresholds
}

function parseReputation(value: unknown): Reputation {
  if (typeof value !== 'object' || value === null) {
    throw new Error('Each reputation must be an object.')
  }

  const reputation = value as Record<string, unknown>

  if (
    typeof reputation.id !== 'string' ||
    reputation.id.length === 0 ||
    typeof reputation.name !== 'string' ||
    reputation.name.length === 0 ||
    typeof reputation.description !== 'string' ||
    reputation.description.length === 0
  ) {
    throw new Error('Reputation entries require id, name, description, and levelThresholds.')
  }

  return {
    id: reputation.id,
    name: reputation.name,
    description: reputation.description,
    levelThresholds: parseLevelThresholds(reputation.levelThresholds, reputation.id),
  }
}

export function parseReputationsConfig(yamlSource: string): ReputationsConfig {
  const parsed = parse(yamlSource) as RawReputationsConfig
  const rawReputations = parsed.reputations

  if (!Array.isArray(rawReputations) || rawReputations.length === 0) {
    throw new Error('reputations.yaml must define a non-empty reputations array.')
  }

  const reputations = rawReputations.map((entry) => parseReputation(entry))
  const seenIds = new Set<string>()

  for (const reputation of reputations) {
    if (seenIds.has(reputation.id)) {
      throw new Error(`Duplicate reputation id "${reputation.id}".`)
    }
    seenIds.add(reputation.id)
  }

  return { reputations }
}
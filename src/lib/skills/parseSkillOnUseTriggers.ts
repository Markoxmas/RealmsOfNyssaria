import { isSkillAffectedTarget } from '@/lib/skills/isSkillAffectedTarget'
import type { SkillOnUseTrigger } from '@/types/skills/skillOnUseTrigger'

function isValidChance(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 1
}

/** Parses optional on-use proc triggers from a skill config record. */
export function parseSkillOnUseTriggers(value: unknown): SkillOnUseTrigger[] | null {
  if (value === undefined) {
    return []
  }

  if (!Array.isArray(value) || value.length === 0) {
    return null
  }

  const triggers: SkillOnUseTrigger[] = []

  for (const entry of value) {
    if (typeof entry !== 'object' || entry === null) {
      return null
    }

    const record = entry as Record<string, unknown>
    if (
      !isValidChance(record.chance) ||
      typeof record.skillId !== 'string' ||
      record.skillId.length === 0 ||
      !isSkillAffectedTarget(record.target)
    ) {
      return null
    }

    triggers.push({
      chance: record.chance,
      skillId: record.skillId,
      target: record.target,
    })
  }

  return triggers
}
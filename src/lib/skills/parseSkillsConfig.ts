import { parse } from 'yaml'
import { isCharacterBonusStatId } from '@/lib/character/isCharacterBonusStatId'
import { isSkillAffectedTarget } from '@/lib/skills/isSkillAffectedTarget'
import { isSkillType } from '@/lib/skills/isSkillType'
import { parseSkillOnUseTriggers } from '@/lib/skills/parseSkillOnUseTriggers'
import { parseSkillScalingStat } from '@/lib/skills/parseSkillScalingStat'
import { validateSkillOnUseTriggers } from '@/lib/skills/validateSkillOnUseTriggers'
import type { Skill } from '@/types/skills/skill'
import type { SkillAffectedStat } from '@/types/skills/skillAffectedStat'
import type { SkillsConfig } from '@/types/skills/skillsConfig'

type RawSkillsConfig = {
  globalCooldownMs?: unknown
  skills?: unknown
}

const defaultGlobalCooldownMs = 1000

function isNonNegativeMs(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

function isNonNegativeNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
}

function isValidAffectedStatAmount(value: unknown): value is number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value === 0) {
    return false
  }

  const abs = Math.abs(value)
  if (abs > 1) {
    return true
  }

  return abs > 0 && abs < 1
}

function parseAffectedStats(value: unknown): SkillAffectedStat[] | null {
  if (!Array.isArray(value) || value.length === 0) {
    return null
  }

  const stats: SkillAffectedStat[] = []
  for (const entry of value) {
    if (typeof entry !== 'object' || entry === null) {
      return null
    }

    const record = entry as Record<string, unknown>
    if (typeof record.stat !== 'string' || !isCharacterBonusStatId(record.stat)) {
      return null
    }
    if (!isValidAffectedStatAmount(record.amount)) {
      return null
    }

    stats.push({ stat: record.stat, amount: record.amount })
  }

  return stats
}

const defaultSkillResourceCost = 1

function parseSkillBase(record: Record<string, unknown>): {
  id: string
  name: string
  icon: string
  skillType: Skill['skillType']
  cooldown: number
  duration: number
  resourceCost: number
} | null {
  if (
    typeof record.id !== 'string' ||
    record.id.length === 0 ||
    typeof record.name !== 'string' ||
    record.name.length === 0 ||
    typeof record.icon !== 'string' ||
    record.icon.length === 0 ||
    !isSkillType(record.skillType) ||
    !isNonNegativeMs(record.cooldown) ||
    !isNonNegativeMs(record.duration)
  ) {
    return null
  }

  const resourceCost =
    record.resourceCost === undefined ? defaultSkillResourceCost : record.resourceCost
  if (!isNonNegativeNumber(resourceCost)) {
    return null
  }

  return {
    id: record.id,
    name: record.name,
    icon: record.icon,
    skillType: record.skillType,
    cooldown: record.cooldown,
    duration: record.duration,
    resourceCost,
  }
}

function parseTransferToNextTarget(record: Record<string, unknown>): boolean | null {
  if (record.transferToNextTarget === undefined) {
    return false
  }

  if (record.transferToNextTarget !== true && record.transferToNextTarget !== false) {
    return null
  }

  return record.transferToNextTarget
}

function parseDamageFields(record: Record<string, unknown>): {
  baseDmg: number
  coefficient: number
  scalingStat: NonNullable<ReturnType<typeof parseSkillScalingStat>>
} | null {
  const scalingStat = parseSkillScalingStat(record.scalingStat)
  if (
    !isNonNegativeNumber(record.baseDmg) ||
    typeof record.coefficient !== 'number' ||
    !Number.isFinite(record.coefficient) ||
    record.coefficient < 0 ||
    scalingStat === null
  ) {
    return null
  }

  return {
    baseDmg: record.baseDmg,
    coefficient: record.coefficient,
    scalingStat,
  }
}

function parseSkill(value: unknown): Skill | null {
  if (typeof value !== 'object' || value === null) {
    return null
  }

  const record = value as Record<string, unknown>
  const base = parseSkillBase(record)
  if (!base) {
    return null
  }

  if (base.skillType === 'buff') {
    const affectedStats = parseAffectedStats(record.affectedStats)
    if (!isSkillAffectedTarget(record.affected) || affectedStats === null) {
      return null
    }

    if (
      record.baseDmg !== undefined ||
      record.coefficient !== undefined ||
      record.scalingStat !== undefined ||
      record.tickCount !== undefined
    ) {
      return null
    }

    const transferToNextTarget = parseTransferToNextTarget(record)
    if (transferToNextTarget === null) {
      return null
    }

    if (transferToNextTarget && record.affected !== 'enemy') {
      return null
    }

    return {
      ...base,
      skillType: 'buff',
      affected: record.affected,
      affectedStats,
      ...(transferToNextTarget ? { transferToNextTarget: true } : {}),
    }
  }

  const damage = parseDamageFields(record)
  if (!damage) {
    return null
  }

  if (record.affected !== undefined || record.affectedStats !== undefined) {
    return null
  }

  if (base.skillType === 'casting-spell' || base.skillType === 'physical-attack') {
    if (record.tickCount !== undefined) {
      return null
    }

    const onUseTriggers = parseSkillOnUseTriggers(record.onUseTriggers)
    if (onUseTriggers === null) {
      return null
    }

    return {
      ...base,
      skillType: base.skillType,
      ...damage,
      ...(onUseTriggers.length > 0 ? { onUseTriggers } : {}),
    }
  }

  if (base.skillType === 'dot' || base.skillType === 'channeling-spell') {
    if (!isPositiveInteger(record.tickCount)) {
      return null
    }

    if (base.skillType === 'channeling-spell' && record.transferToNextTarget !== undefined) {
      return null
    }

    const transferToNextTarget =
      base.skillType === 'dot' ? parseTransferToNextTarget(record) : false
    if (transferToNextTarget === null) {
      return null
    }

    return {
      ...base,
      skillType: base.skillType,
      tickCount: record.tickCount,
      ...damage,
      ...(transferToNextTarget ? { transferToNextTarget: true } : {}),
    }
  }

  return null
}

export function parseSkillsConfig(yamlText: string): SkillsConfig {
  const raw = parse(yamlText) as RawSkillsConfig

  const globalCooldownMs =
    raw.globalCooldownMs === undefined ? defaultGlobalCooldownMs : raw.globalCooldownMs

  if (!isNonNegativeMs(globalCooldownMs)) {
    throw new Error('Skills config "globalCooldownMs" must be a non-negative number.')
  }

  if (!Array.isArray(raw.skills)) {
    throw new Error('Skills config "skills" must be an array.')
  }

  const skills: Skill[] = []
  for (let index = 0; index < raw.skills.length; index += 1) {
    const skill = parseSkill(raw.skills[index])
    if (!skill) {
      throw new Error(`Skills config entry at index ${index} is invalid.`)
    }
    skills.push(skill)
  }

  const ids = skills.map((skill) => skill.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('Skills config skill ids must be unique.')
  }

  validateSkillOnUseTriggers(skills)

  return { globalCooldownMs, skills }
}
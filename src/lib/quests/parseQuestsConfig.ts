import { parse } from 'yaml'
import { isQuestAssignmentType } from '@/lib/quests/isQuestAssignmentType'
import { parseQuestLore } from '@/lib/quests/parseQuestLore'
import { parseReputationGrants } from '@/lib/reputation/parseReputationGrants'
import type { Craft } from '@/types/professions/craft'
import type { Item } from '@/types/items/item'
import type { Monster } from '@/types/monsters/monster'
import type { Quest } from '@/types/quests/quest'
import type { QuestAssignment } from '@/types/quests/questAssignment'
import type { QuestReward } from '@/types/quests/questReward'
import type { QuestsConfig } from '@/types/quests/questsConfig'

type RawQuestsConfig = {
  quests?: unknown
}

type ParseQuestsConfigOptions = {
  itemsById?: Readonly<Record<string, Item>>
  monstersById?: Readonly<Record<string, Monster>>
  craftsById?: Readonly<Record<string, Craft>>
  knownReputationIds?: ReadonlySet<string>
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0
}

function isQuestReward(value: unknown): value is QuestReward {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const reward = value as Record<string, unknown>
  return (
    typeof reward.id === 'string' &&
    reward.id.length > 0 &&
    isPositiveInteger(reward.amount)
  )
}

function isQuestAssignment(value: unknown): value is QuestAssignment {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const assignment = value as Record<string, unknown>
  return (
    isQuestAssignmentType(assignment.type) &&
    typeof assignment.description === 'string' &&
    assignment.description.length > 0 &&
    typeof assignment.targetId === 'string' &&
    assignment.targetId.length > 0 &&
    isPositiveInteger(assignment.amount)
  )
}

function isQuestBase(value: unknown): value is Omit<Quest, 'lore'> & { lore?: unknown } {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const quest = value as Record<string, unknown>
  return (
    typeof quest.id === 'string' &&
    quest.id.length > 0 &&
    typeof quest.title === 'string' &&
    quest.title.length > 0 &&
    Array.isArray(quest.description) &&
    quest.description.length > 0 &&
    quest.description.every(
      (paragraph) => typeof paragraph === 'string' && paragraph.length > 0,
    ) &&
    Array.isArray(quest.assignments) &&
    quest.assignments.length > 0 &&
    quest.assignments.every(isQuestAssignment) &&
    Array.isArray(quest.rewards) &&
    quest.rewards.every(isQuestReward) &&
    isNonNegativeInteger(quest.exp)
  )
}

function parseQuest(value: unknown, options: ParseQuestsConfigOptions): Quest {
  if (!isQuestBase(value)) {
    throw new Error('Invalid quest entry in quests config.')
  }

  const raw = value as Record<string, unknown>
  const lore = parseQuestLore(raw.lore, String(raw.id))

  const mapPartId =
    raw.mapPartId === undefined
      ? undefined
      : typeof raw.mapPartId === 'string' && raw.mapPartId.length > 0
        ? raw.mapPartId
        : undefined

  if (raw.mapPartId !== undefined && mapPartId === undefined) {
    throw new Error(`Quest "${String(raw.id)}" has invalid mapPartId.`)
  }

  const reputationRewards = parseReputationGrants(raw.reputationRewards, {
    knownReputationIds: options.knownReputationIds,
    sourceLabel: `Quest "${String(raw.id)}"`,
    fieldName: 'reputationRewards',
  })

  return {
    id: String(raw.id),
    mapPartId,
    title: String(raw.title),
    description: raw.description as string[],
    lore,
    assignments: raw.assignments as Quest['assignments'],
    rewards: raw.rewards as Quest['rewards'],
    exp: raw.exp as number,
    ...(reputationRewards ? { reputationRewards } : {}),
  }
}

function validateAssignmentTargets(
  quest: Quest,
  options: ParseQuestsConfigOptions,
): void {
  for (const assignment of quest.assignments) {
    if (assignment.type === 'kill') {
      if (options.monstersById && !options.monstersById[assignment.targetId]) {
        throw new Error(
          `Quest "${quest.id}" assignment targets unknown monster "${assignment.targetId}".`,
        )
      }
      continue
    }

    if (assignment.type === 'craft') {
      if (options.craftsById && !options.craftsById[assignment.targetId]) {
        throw new Error(
          `Quest "${quest.id}" assignment targets unknown craft "${assignment.targetId}".`,
        )
      }
      continue
    }

    // gather | collect → item id
    if (options.itemsById && !options.itemsById[assignment.targetId]) {
      throw new Error(
        `Quest "${quest.id}" assignment targets unknown item "${assignment.targetId}".`,
      )
    }
  }
}

export function parseQuestsConfig(
  yamlText: string,
  options: ParseQuestsConfigOptions = {},
): QuestsConfig {
  const raw = parse(yamlText) as RawQuestsConfig

  if (!Array.isArray(raw.quests)) {
    throw new Error('Quests config "quests" must be an array of quests.')
  }

  let quests: Quest[]
  try {
    quests = raw.quests.map((entry) => parseQuest(entry, options))
  } catch {
    throw new Error('Quests config "quests" must be an array of quests.')
  }

  const ids = quests.map((quest) => quest.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('Quests config quest ids must be unique.')
  }

  for (const quest of quests) {
    validateAssignmentTargets(quest, options)

    if (options.itemsById) {
      for (const reward of quest.rewards) {
        if (!options.itemsById[reward.id]) {
          throw new Error(`Quest "${quest.id}" rewards unknown item "${reward.id}".`)
        }
      }
    }
  }

  return {
    quests,
  }
}

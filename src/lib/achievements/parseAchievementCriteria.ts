import { parseRequirementList, readCriteriaRecord } from '@/lib/achievements/parseRequirementList'
import { getQuestIdsByMapPartId } from '@/lib/quests/getQuestIdsByMapPartId'
import { isItemType } from '@/lib/items/isItemType'
import type { AchievementCriteria } from '@/types/achievements/achievementCriteria'
import type { Item } from '@/types/items/item'
import type { Monster } from '@/types/monsters/monster'
import type { Mount } from '@/types/mounts/mount'
import type { Pet } from '@/types/pets/pet'
import type { Profession } from '@/types/professions/profession'
import type { Quest } from '@/types/quests/quest'

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

type ParseAchievementCriteriaOptions = {
  monstersById: Readonly<Record<string, Monster>>
  itemsById: Readonly<Record<string, Item>>
  professionsById: Readonly<Record<string, Profession>>
  questsById: Readonly<Record<string, Quest>>
  petsById: Readonly<Record<string, Pet>>
  mountsById: Readonly<Record<string, Mount>>
  mapPartIds: ReadonlySet<string>
}

export function parseAchievementCriteria(
  raw: unknown,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
): AchievementCriteria {
  const criteria = readCriteriaRecord(raw, achievementId)
  const kind = criteria.kind

  if (kind === 'monsterKills') {
    return parseMonsterKillsCriteria(criteria, options, achievementId)
  }

  if (kind === 'itemsObtained') {
    return parseItemsObtainedCriteria(criteria, options, achievementId)
  }

  if (kind === 'itemsObtainedByType') {
    return parseItemsObtainedByTypeCriteria(criteria, achievementId)
  }

  if (kind === 'professionLevel') {
    return parseProfessionLevelCriteria(criteria, options, achievementId)
  }

  if (kind === 'professionGatherUnits') {
    return parseProfessionGatherUnitsCriteria(criteria, options, achievementId)
  }

  if (kind === 'professionCraftUnits') {
    return parseProfessionCraftUnitsCriteria(criteria, options, achievementId)
  }

  if (kind === 'questCompleted') {
    return parseQuestCompletedCriteria(criteria, options, achievementId)
  }

  if (kind === 'mapPartQuestsCompleted') {
    return parseMapPartQuestsCompletedCriteria(criteria, options, achievementId)
  }

  if (kind === 'petsOwned') {
    return parsePetsOwnedCriteria(criteria, options, achievementId)
  }

  if (kind === 'mountsOwned') {
    return parseMountsOwnedCriteria(criteria, options, achievementId)
  }

  if (kind === 'petsOwnedCount') {
    return parsePetsOwnedCountCriteria(criteria, achievementId)
  }

  if (kind === 'mountsOwnedCount') {
    return parseMountsOwnedCountCriteria(criteria, achievementId)
  }

  throw new Error(`Achievement "${achievementId}" has unsupported criteria kind.`)
}

function parseMonsterKillsCriteria(
  criteria: Record<string, unknown>,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
): AchievementCriteria {
  const legacy =
    typeof criteria.monsterId === 'string' &&
    criteria.monsterId.length > 0 &&
    isPositiveInteger(criteria.target)
      ? { monsterId: criteria.monsterId, target: criteria.target }
      : undefined

  const requirements = parseRequirementList(
    criteria,
    achievementId,
    (entry, index) => parseMonsterKillRequirement(entry, index, options, achievementId),
    legacy ? parseMonsterKillRequirement(legacy, 0, options, achievementId) : undefined,
  )

  return { kind: 'monsterKills', requirements }
}

function parseMonsterKillRequirement(
  entry: unknown,
  index: number,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
) {
  if (typeof entry !== 'object' || entry === null) {
    throw new Error(`Achievement "${achievementId}" requirements[${index}] is invalid.`)
  }

  const requirement = entry as Record<string, unknown>
  if (typeof requirement.monsterId !== 'string' || requirement.monsterId.length === 0) {
    throw new Error(`Achievement "${achievementId}" monsterKills requires monsterId.`)
  }

  if (!options.monstersById[requirement.monsterId]) {
    throw new Error(
      `Achievement "${achievementId}" references unknown monster "${requirement.monsterId}".`,
    )
  }

  if (!isPositiveInteger(requirement.target)) {
    throw new Error(`Achievement "${achievementId}" monsterKills requires positive target.`)
  }

  return { monsterId: requirement.monsterId, target: requirement.target }
}

function parseItemsObtainedCriteria(
  criteria: Record<string, unknown>,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
): AchievementCriteria {
  const legacy =
    typeof criteria.itemId === 'string' &&
    criteria.itemId.length > 0 &&
    isPositiveInteger(criteria.target)
      ? { itemId: criteria.itemId, target: criteria.target }
      : undefined

  const requirements = parseRequirementList(
    criteria,
    achievementId,
    (entry, index) => parseItemObtainedRequirement(entry, index, options, achievementId),
    legacy ? parseItemObtainedRequirement(legacy, 0, options, achievementId) : undefined,
  )

  return { kind: 'itemsObtained', requirements }
}

function parseItemObtainedRequirement(
  entry: unknown,
  index: number,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
) {
  if (typeof entry !== 'object' || entry === null) {
    throw new Error(`Achievement "${achievementId}" requirements[${index}] is invalid.`)
  }

  const requirement = entry as Record<string, unknown>
  if (typeof requirement.itemId !== 'string' || requirement.itemId.length === 0) {
    throw new Error(`Achievement "${achievementId}" itemsObtained requires itemId.`)
  }

  if (!options.itemsById[requirement.itemId]) {
    throw new Error(
      `Achievement "${achievementId}" references unknown item "${requirement.itemId}".`,
    )
  }

  if (!isPositiveInteger(requirement.target)) {
    throw new Error(`Achievement "${achievementId}" itemsObtained requires positive target.`)
  }

  return { itemId: requirement.itemId, target: requirement.target }
}

function parseItemsObtainedByTypeCriteria(
  criteria: Record<string, unknown>,
  achievementId: string,
): AchievementCriteria {
  const legacy =
    isItemType(criteria.itemType) && isPositiveInteger(criteria.target)
      ? { itemType: criteria.itemType, target: criteria.target }
      : undefined

  const requirements = parseRequirementList(
    criteria,
    achievementId,
    (entry, index) => parseItemTypeObtainedRequirement(entry, index, achievementId),
    legacy ? parseItemTypeObtainedRequirement(legacy, 0, achievementId) : undefined,
  )

  return { kind: 'itemsObtainedByType', requirements }
}

function parseItemTypeObtainedRequirement(entry: unknown, index: number, achievementId: string) {
  if (typeof entry !== 'object' || entry === null) {
    throw new Error(`Achievement "${achievementId}" requirements[${index}] is invalid.`)
  }

  const requirement = entry as Record<string, unknown>
  if (!isItemType(requirement.itemType)) {
    throw new Error(`Achievement "${achievementId}" itemsObtainedByType requires itemType.`)
  }

  if (!isPositiveInteger(requirement.target)) {
    throw new Error(`Achievement "${achievementId}" itemsObtainedByType requires positive target.`)
  }

  return { itemType: requirement.itemType, target: requirement.target }
}

function parseProfessionLevelCriteria(
  criteria: Record<string, unknown>,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
): AchievementCriteria {
  const legacy =
    typeof criteria.professionId === 'string' &&
    criteria.professionId.length > 0 &&
    isPositiveInteger(criteria.target)
      ? { professionId: criteria.professionId, target: criteria.target }
      : undefined

  const requirements = parseRequirementList(
    criteria,
    achievementId,
    (entry, index) => parseProfessionLevelRequirement(entry, index, options, achievementId),
    legacy ? parseProfessionLevelRequirement(legacy, 0, options, achievementId) : undefined,
  )

  return { kind: 'professionLevel', requirements }
}

function parseProfessionLevelRequirement(
  entry: unknown,
  index: number,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
) {
  if (typeof entry !== 'object' || entry === null) {
    throw new Error(`Achievement "${achievementId}" requirements[${index}] is invalid.`)
  }

  const requirement = entry as Record<string, unknown>
  if (typeof requirement.professionId !== 'string' || requirement.professionId.length === 0) {
    throw new Error(`Achievement "${achievementId}" professionLevel requires professionId.`)
  }

  const profession = options.professionsById[requirement.professionId]
  if (!profession) {
    throw new Error(
      `Achievement "${achievementId}" references unknown profession "${requirement.professionId}".`,
    )
  }

  if (!isPositiveInteger(requirement.target)) {
    throw new Error(`Achievement "${achievementId}" professionLevel requires positive target.`)
  }

  if (requirement.target > profession.maxLevel) {
    throw new Error(
      `Achievement "${achievementId}" professionLevel target exceeds max for "${requirement.professionId}".`,
    )
  }

  return { professionId: requirement.professionId, target: requirement.target }
}

function parseProfessionGatherUnitsCriteria(
  criteria: Record<string, unknown>,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
): AchievementCriteria {
  const legacy =
    typeof criteria.professionId === 'string' &&
    criteria.professionId.length > 0 &&
    isPositiveInteger(criteria.target)
      ? { professionId: criteria.professionId, target: criteria.target }
      : undefined

  const requirements = parseRequirementList(
    criteria,
    achievementId,
    (entry, index) => parseProfessionGatherRequirement(entry, index, options, achievementId),
    legacy
      ? parseProfessionGatherRequirement(legacy, 0, options, achievementId)
      : undefined,
  )

  return { kind: 'professionGatherUnits', requirements }
}

function parseProfessionGatherRequirement(
  entry: unknown,
  index: number,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
) {
  if (typeof entry !== 'object' || entry === null) {
    throw new Error(`Achievement "${achievementId}" requirements[${index}] is invalid.`)
  }

  const requirement = entry as Record<string, unknown>
  if (typeof requirement.professionId !== 'string' || requirement.professionId.length === 0) {
    throw new Error(`Achievement "${achievementId}" professionGatherUnits requires professionId.`)
  }

  const profession = options.professionsById[requirement.professionId]
  if (!profession) {
    throw new Error(
      `Achievement "${achievementId}" references unknown profession "${requirement.professionId}".`,
    )
  }

  if (profession.kind !== 'gather') {
    throw new Error(
      `Achievement "${achievementId}" professionGatherUnits requires a gather profession.`,
    )
  }

  if (!isPositiveInteger(requirement.target)) {
    throw new Error(
      `Achievement "${achievementId}" professionGatherUnits requires positive target.`,
    )
  }

  return { professionId: requirement.professionId, target: requirement.target }
}

function parseProfessionCraftUnitsCriteria(
  criteria: Record<string, unknown>,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
): AchievementCriteria {
  const legacy =
    typeof criteria.professionId === 'string' &&
    criteria.professionId.length > 0 &&
    isPositiveInteger(criteria.target)
      ? { professionId: criteria.professionId, target: criteria.target }
      : undefined

  const requirements = parseRequirementList(
    criteria,
    achievementId,
    (entry, index) => parseProfessionCraftRequirement(entry, index, options, achievementId),
    legacy ? parseProfessionCraftRequirement(legacy, 0, options, achievementId) : undefined,
  )

  return { kind: 'professionCraftUnits', requirements }
}

function parseProfessionCraftRequirement(
  entry: unknown,
  index: number,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
) {
  if (typeof entry !== 'object' || entry === null) {
    throw new Error(`Achievement "${achievementId}" requirements[${index}] is invalid.`)
  }

  const requirement = entry as Record<string, unknown>
  if (typeof requirement.professionId !== 'string' || requirement.professionId.length === 0) {
    throw new Error(`Achievement "${achievementId}" professionCraftUnits requires professionId.`)
  }

  const profession = options.professionsById[requirement.professionId]
  if (!profession) {
    throw new Error(
      `Achievement "${achievementId}" references unknown profession "${requirement.professionId}".`,
    )
  }

  if (profession.kind !== 'craft') {
    throw new Error(
      `Achievement "${achievementId}" professionCraftUnits requires a craft profession.`,
    )
  }

  if (!isPositiveInteger(requirement.target)) {
    throw new Error(`Achievement "${achievementId}" professionCraftUnits requires positive target.`)
  }

  return { professionId: requirement.professionId, target: requirement.target }
}

function parseQuestCompletedCriteria(
  criteria: Record<string, unknown>,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
): AchievementCriteria {
  const legacy =
    typeof criteria.questId === 'string' && criteria.questId.length > 0
      ? { questId: criteria.questId }
      : undefined

  const requirements = parseRequirementList(
    criteria,
    achievementId,
    (entry, index) => parseQuestCompletedRequirement(entry, index, options, achievementId),
    legacy ? parseQuestCompletedRequirement(legacy, 0, options, achievementId) : undefined,
  )

  return { kind: 'questCompleted', requirements }
}

function parseQuestCompletedRequirement(
  entry: unknown,
  index: number,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
) {
  if (typeof entry !== 'object' || entry === null) {
    throw new Error(`Achievement "${achievementId}" requirements[${index}] is invalid.`)
  }

  const requirement = entry as Record<string, unknown>
  if (typeof requirement.questId !== 'string' || requirement.questId.length === 0) {
    throw new Error(`Achievement "${achievementId}" questCompleted requires questId.`)
  }

  if (!options.questsById[requirement.questId]) {
    throw new Error(
      `Achievement "${achievementId}" references unknown quest "${requirement.questId}".`,
    )
  }

  return { questId: requirement.questId }
}

function parseMapPartQuestsCompletedCriteria(
  criteria: Record<string, unknown>,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
): AchievementCriteria {
  if (typeof criteria.mapPartId !== 'string' || criteria.mapPartId.length === 0) {
    throw new Error(`Achievement "${achievementId}" mapPartQuestsCompleted requires mapPartId.`)
  }

  if (!options.mapPartIds.has(criteria.mapPartId)) {
    throw new Error(
      `Achievement "${achievementId}" references unknown map part "${criteria.mapPartId}".`,
    )
  }

  const questIds = getQuestIdsByMapPartId(Object.values(options.questsById), criteria.mapPartId)
  if (questIds.length === 0) {
    throw new Error(
      `Achievement "${achievementId}" mapPartQuestsCompleted has no quests tagged for "${criteria.mapPartId}".`,
    )
  }

  return {
    kind: 'mapPartQuestsCompleted',
    mapPartId: criteria.mapPartId,
    requirements: questIds.map((questId) => ({ questId })),
  }
}

function parsePetsOwnedCriteria(
  criteria: Record<string, unknown>,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
): AchievementCriteria {
  const legacy =
    typeof criteria.petId === 'string' && criteria.petId.length > 0
      ? { petId: criteria.petId }
      : undefined

  const requirements = parseRequirementList(
    criteria,
    achievementId,
    (entry, index) => parsePetOwnedRequirement(entry, index, options, achievementId),
    legacy ? parsePetOwnedRequirement(legacy, 0, options, achievementId) : undefined,
  )

  return { kind: 'petsOwned', requirements }
}

function parsePetOwnedRequirement(
  entry: unknown,
  index: number,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
) {
  if (typeof entry !== 'object' || entry === null) {
    throw new Error(`Achievement "${achievementId}" requirements[${index}] is invalid.`)
  }

  const requirement = entry as Record<string, unknown>
  if (typeof requirement.petId !== 'string' || requirement.petId.length === 0) {
    throw new Error(`Achievement "${achievementId}" petsOwned requires petId.`)
  }

  if (!options.petsById[requirement.petId]) {
    throw new Error(`Achievement "${achievementId}" references unknown pet "${requirement.petId}".`)
  }

  return { petId: requirement.petId }
}

function parseMountsOwnedCriteria(
  criteria: Record<string, unknown>,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
): AchievementCriteria {
  const legacy =
    typeof criteria.mountId === 'string' && criteria.mountId.length > 0
      ? { mountId: criteria.mountId }
      : undefined

  const requirements = parseRequirementList(
    criteria,
    achievementId,
    (entry, index) => parseMountOwnedRequirement(entry, index, options, achievementId),
    legacy ? parseMountOwnedRequirement(legacy, 0, options, achievementId) : undefined,
  )

  return { kind: 'mountsOwned', requirements }
}

function parseMountOwnedRequirement(
  entry: unknown,
  index: number,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
) {
  if (typeof entry !== 'object' || entry === null) {
    throw new Error(`Achievement "${achievementId}" requirements[${index}] is invalid.`)
  }

  const requirement = entry as Record<string, unknown>
  if (typeof requirement.mountId !== 'string' || requirement.mountId.length === 0) {
    throw new Error(`Achievement "${achievementId}" mountsOwned requires mountId.`)
  }

  if (!options.mountsById[requirement.mountId]) {
    throw new Error(
      `Achievement "${achievementId}" references unknown mount "${requirement.mountId}".`,
    )
  }

  return { mountId: requirement.mountId }
}

function parsePetsOwnedCountCriteria(
  criteria: Record<string, unknown>,
  achievementId: string,
): AchievementCriteria {
  if (!isPositiveInteger(criteria.target)) {
    throw new Error(`Achievement "${achievementId}" petsOwnedCount requires positive integer target.`)
  }

  return { kind: 'petsOwnedCount', target: criteria.target }
}

function parseMountsOwnedCountCriteria(
  criteria: Record<string, unknown>,
  achievementId: string,
): AchievementCriteria {
  if (!isPositiveInteger(criteria.target)) {
    throw new Error(
      `Achievement "${achievementId}" mountsOwnedCount requires positive integer target.`,
    )
  }

  return { kind: 'mountsOwnedCount', target: criteria.target }
}
import { parseSkillTreeStatBonuses } from '@/lib/skills/parseSkillTreeStatBonuses'
import type { SkillTreeLearnSkillNode } from '@/types/skills/skillTreeLearnSkillNode'
import type { SkillTreeNode } from '@/types/skills/skillTreeNode'
import type { SkillTreeNodeRequirement } from '@/types/skills/skillTreeNodeRequirement'
import type { SkillTreeStatBonusNode } from '@/types/skills/skillTreeStatBonusNode'
import type { SkillTreeUpgradeSkillNode } from '@/types/skills/skillTreeUpgradeSkillNode'

type SkillTreeNodeBase = {
  id: string
  row: number
  column: number
  maxRanks: number
  requires: SkillTreeNodeRequirement[]
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

function parseRequirement(value: unknown): SkillTreeNodeRequirement | null {
  if (typeof value !== 'object' || value === null) {
    return null
  }

  const record = value as Record<string, unknown>
  if (typeof record.nodeId !== 'string' || record.nodeId.length === 0) {
    return null
  }
  if (!isPositiveInteger(record.points)) {
    return null
  }

  return { nodeId: record.nodeId, points: record.points }
}

function parseRequires(value: unknown): SkillTreeNodeRequirement[] | null {
  if (value === undefined) {
    return []
  }
  if (!Array.isArray(value)) {
    return null
  }

  const requires: SkillTreeNodeRequirement[] = []
  for (const entry of value) {
    const requirement = parseRequirement(entry)
    if (!requirement) {
      return null
    }
    requires.push(requirement)
  }

  return requires
}

function parseNodeBase(value: unknown): SkillTreeNodeBase | null {
  if (typeof value !== 'object' || value === null) {
    return null
  }

  const record = value as Record<string, unknown>
  if (
    typeof record.id !== 'string' ||
    record.id.length === 0 ||
    !isPositiveInteger(record.row) ||
    !isPositiveInteger(record.column) ||
    !isPositiveInteger(record.maxRanks)
  ) {
    return null
  }

  const requires = parseRequires(record.requires)
  if (!requires) {
    return null
  }

  return {
    id: record.id,
    row: record.row,
    column: record.column,
    maxRanks: record.maxRanks,
    requires,
  }
}

function parseLearnSkillNode(
  value: unknown,
  knownSkillIds: ReadonlySet<string>,
): SkillTreeLearnSkillNode | null {
  const base = parseNodeBase(value)
  if (!base || typeof value !== 'object' || value === null) {
    return null
  }

  const record = value as Record<string, unknown>
  if (
    record.type !== 'learn-skill' ||
    typeof record.skillId !== 'string' ||
    record.skillId.length === 0
  ) {
    return null
  }
  if (!knownSkillIds.has(record.skillId)) {
    return null
  }

  return {
    ...base,
    type: 'learn-skill',
    skillId: record.skillId,
  }
}

function parseUpgradeSkillNode(
  value: unknown,
  knownSkillIds: ReadonlySet<string>,
): SkillTreeUpgradeSkillNode | null {
  const base = parseNodeBase(value)
  if (!base || typeof value !== 'object' || value === null) {
    return null
  }

  const record = value as Record<string, unknown>
  if (
    record.type !== 'upgrade-skill' ||
    typeof record.replacesSkillId !== 'string' ||
    record.replacesSkillId.length === 0 ||
    typeof record.grantsSkillId !== 'string' ||
    record.grantsSkillId.length === 0 ||
    typeof record.description !== 'string' ||
    record.description.length === 0
  ) {
    return null
  }

  if (
    !knownSkillIds.has(record.replacesSkillId) ||
    !knownSkillIds.has(record.grantsSkillId) ||
    record.replacesSkillId === record.grantsSkillId
  ) {
    return null
  }

  return {
    ...base,
    type: 'upgrade-skill',
    replacesSkillId: record.replacesSkillId,
    grantsSkillId: record.grantsSkillId,
    description: record.description,
  }
}

function parseStatBonusNode(value: unknown): SkillTreeStatBonusNode | null {
  const base = parseNodeBase(value)
  if (!base || typeof value !== 'object' || value === null) {
    return null
  }

  const record = value as Record<string, unknown>
  if (
    record.type !== 'stat-bonus' ||
    typeof record.name !== 'string' ||
    record.name.length === 0 ||
    typeof record.icon !== 'string' ||
    record.icon.length === 0 ||
    typeof record.description !== 'string' ||
    record.description.length === 0
  ) {
    return null
  }

  const statBonuses = parseSkillTreeStatBonuses(record.statBonuses)
  if (!statBonuses) {
    return null
  }

  return {
    ...base,
    type: 'stat-bonus',
    name: record.name,
    icon: record.icon,
    description: record.description,
    statBonuses,
  }
}

export function parseSkillTreeNode(
  value: unknown,
  knownSkillIds: ReadonlySet<string>,
): SkillTreeNode | null {
  if (typeof value !== 'object' || value === null) {
    return null
  }

  const type = (value as Record<string, unknown>).type
  if (type === 'learn-skill') {
    return parseLearnSkillNode(value, knownSkillIds)
  }
  if (type === 'upgrade-skill') {
    return parseUpgradeSkillNode(value, knownSkillIds)
  }
  if (type === 'stat-bonus') {
    return parseStatBonusNode(value)
  }

  return null
}

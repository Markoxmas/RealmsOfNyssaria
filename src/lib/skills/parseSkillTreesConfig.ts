import { parse } from 'yaml'
import { isCharacterClassId } from '@/lib/character/isCharacterClassId'
import type { SkillTree } from '@/types/skills/skillTree'
import type { SkillTreeLearnSkillNode } from '@/types/skills/skillTreeLearnSkillNode'
import type { SkillTreeNode } from '@/types/skills/skillTreeNode'
import type { SkillTreeNodeRequirement } from '@/types/skills/skillTreeNodeRequirement'
import type { SkillTreeUpgradeSkillNode } from '@/types/skills/skillTreeUpgradeSkillNode'
import type { SkillTreesConfig } from '@/types/skills/skillTreesConfig'

type ParseSkillTreesConfigOptions = {
  knownSkillIds: ReadonlySet<string>
}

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

function parseSkillTreeNode(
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

  return null
}

function treeHasCycle(tree: SkillTree): boolean {
  const nodesById = new Map(tree.nodes.map((node) => [node.id, node]))
  const visiting = new Set<string>()
  const visited = new Set<string>()

  function visit(nodeId: string): boolean {
    if (visiting.has(nodeId)) {
      return true
    }
    if (visited.has(nodeId)) {
      return false
    }

    visiting.add(nodeId)
    const node = nodesById.get(nodeId)
    if (node) {
      for (const requirement of node.requires) {
        if (visit(requirement.nodeId)) {
          return true
        }
      }
    }
    visiting.delete(nodeId)
    visited.add(nodeId)
    return false
  }

  return tree.nodes.some((node) => visit(node.id))
}

function parseSkillTree(value: unknown, knownSkillIds: ReadonlySet<string>): SkillTree | null {
  if (typeof value !== 'object' || value === null) {
    return null
  }

  const record = value as Record<string, unknown>
  if (
    typeof record.id !== 'string' ||
    record.id.length === 0 ||
    !isCharacterClassId(record.classId) ||
    typeof record.name !== 'string' ||
    record.name.length === 0 ||
    typeof record.description !== 'string' ||
    !Array.isArray(record.nodes) ||
    record.nodes.length === 0
  ) {
    return null
  }

  const nodes: SkillTreeNode[] = []
  for (const entry of record.nodes) {
    const node = parseSkillTreeNode(entry, knownSkillIds)
    if (!node) {
      return null
    }
    nodes.push(node)
  }

  const nodeIds = nodes.map((node) => node.id)
  if (new Set(nodeIds).size !== nodeIds.length) {
    return null
  }

  const positions = nodes.map((node) => `${node.row}:${node.column}`)
  if (new Set(positions).size !== positions.length) {
    return null
  }

  const nodeIdSet = new Set(nodeIds)
  for (const node of nodes) {
    for (const requirement of node.requires) {
      if (!nodeIdSet.has(requirement.nodeId) || requirement.nodeId === node.id) {
        return null
      }
    }
  }

  const tree: SkillTree = {
    id: record.id,
    classId: record.classId,
    name: record.name,
    description: record.description,
    nodes,
  }

  if (treeHasCycle(tree)) {
    return null
  }

  return tree
}

export function parseSkillTreesConfig(
  yamlText: string,
  options: ParseSkillTreesConfigOptions,
): SkillTreesConfig {
  const raw = parse(yamlText) as { skillTrees?: unknown }

  if (!Array.isArray(raw.skillTrees)) {
    throw new Error('Skill trees config "skillTrees" must be an array.')
  }

  const skillTrees: SkillTree[] = []
  for (let index = 0; index < raw.skillTrees.length; index += 1) {
    const tree = parseSkillTree(raw.skillTrees[index], options.knownSkillIds)
    if (!tree) {
      throw new Error(`Skill trees config entry at index ${index} is invalid.`)
    }
    skillTrees.push(tree)
  }

  const ids = skillTrees.map((tree) => tree.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('Skill trees config tree ids must be unique.')
  }

  return { skillTrees }
}

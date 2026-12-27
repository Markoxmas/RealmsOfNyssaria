import { parse } from 'yaml'
import { isCharacterClassId } from '@/lib/character/isCharacterClassId'
import type { SkillTree } from '@/types/skills/skillTree'
import type { SkillTreeLearnSkillNode } from '@/types/skills/skillTreeLearnSkillNode'
import type { SkillTreeNodeRequirement } from '@/types/skills/skillTreeNodeRequirement'
import type { SkillTreesConfig } from '@/types/skills/skillTreesConfig'

type ParseSkillTreesConfigOptions = {
  knownSkillIds: ReadonlySet<string>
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

function parseLearnSkillNode(
  value: unknown,
  knownSkillIds: ReadonlySet<string>,
): SkillTreeLearnSkillNode | null {
  if (typeof value !== 'object' || value === null) {
    return null
  }

  const record = value as Record<string, unknown>
  if (
    typeof record.id !== 'string' ||
    record.id.length === 0 ||
    !isPositiveInteger(record.row) ||
    !isPositiveInteger(record.column) ||
    !isPositiveInteger(record.maxRanks) ||
    record.type !== 'learn-skill' ||
    typeof record.skillId !== 'string' ||
    record.skillId.length === 0
  ) {
    return null
  }

  if (!knownSkillIds.has(record.skillId)) {
    return null
  }

  const requires: SkillTreeNodeRequirement[] = []
  if (record.requires !== undefined) {
    if (!Array.isArray(record.requires)) {
      return null
    }
    for (const entry of record.requires) {
      const requirement = parseRequirement(entry)
      if (!requirement) {
        return null
      }
      requires.push(requirement)
    }
  }

  return {
    id: record.id,
    row: record.row,
    column: record.column,
    maxRanks: record.maxRanks,
    type: 'learn-skill',
    skillId: record.skillId,
    requires,
  }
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

  const nodes: SkillTreeLearnSkillNode[] = []
  for (const entry of record.nodes) {
    const node = parseLearnSkillNode(entry, knownSkillIds)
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

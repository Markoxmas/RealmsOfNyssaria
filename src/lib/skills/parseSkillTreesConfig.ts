import { parse } from 'yaml'
import { parseSkillTreeNode } from '@/lib/skills/parseSkillTreeNode'
import type { CharacterClassId } from '@/types/character/characterClassId'
import type { CharacterSubclassId } from '@/types/character/characterSubclassId'
import type { SkillTree } from '@/types/skills/skillTree'
import type { SkillTreeNode } from '@/types/skills/skillTreeNode'
import type { SkillTreesConfig } from '@/types/skills/skillTreesConfig'

type ParseSkillTreesConfigOptions = {
  knownSkillIds: ReadonlySet<string>
  knownClassIds: ReadonlySet<string>
  knownSubclassKeys: ReadonlySet<string>
}

function isKnownClassId(
  value: unknown,
  knownClassIds: ReadonlySet<string>,
): value is CharacterClassId {
  return typeof value === 'string' && knownClassIds.has(value)
}

function isKnownSubclassId(value: unknown): value is CharacterSubclassId {
  return typeof value === 'string' && value.trim() !== ''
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

function parseSkillTree(
  value: unknown,
  knownSkillIds: ReadonlySet<string>,
  knownClassIds: ReadonlySet<string>,
  knownSubclassKeys: ReadonlySet<string>,
): SkillTree | null {
  if (typeof value !== 'object' || value === null) {
    return null
  }

  const record = value as Record<string, unknown>
  const classId = record.classId
  const subclassId = record.subclassId
  if (
    typeof record.id !== 'string' ||
    record.id.length === 0 ||
    !isKnownClassId(classId, knownClassIds) ||
    !isKnownSubclassId(subclassId) ||
    !knownSubclassKeys.has(`${classId}:${subclassId}`) ||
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
    classId,
    subclassId,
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
    const tree = parseSkillTree(
      raw.skillTrees[index],
      options.knownSkillIds,
      options.knownClassIds,
      options.knownSubclassKeys,
    )
    if (!tree) {
      throw new Error(`Skill trees config entry at index ${index} is invalid.`)
    }
    skillTrees.push(tree)
  }

  const ids = skillTrees.map((tree) => tree.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('Skill trees config tree ids must be unique.')
  }

  const subclassKeys = skillTrees.map((tree) => `${tree.classId}:${tree.subclassId}`)
  if (new Set(subclassKeys).size !== subclassKeys.length) {
    throw new Error('Skill trees config subclass trees must be unique.')
  }

  const nodeIds = skillTrees.flatMap((tree) => tree.nodes.map((node) => node.id))
  if (new Set(nodeIds).size !== nodeIds.length) {
    throw new Error('Skill trees config node ids must be unique.')
  }

  return { skillTrees }
}

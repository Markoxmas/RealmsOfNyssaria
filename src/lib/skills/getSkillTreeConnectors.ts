import type { SkillTree } from '@/types/skills/skillTree'

export type SkillTreeConnector = {
  fromNodeId: string
  toNodeId: string
}

export function getSkillTreeConnectors(tree: SkillTree): SkillTreeConnector[] {
  const connectors: SkillTreeConnector[] = []

  for (const node of tree.nodes) {
    for (const requirement of node.requires) {
      connectors.push({
        fromNodeId: requirement.nodeId,
        toNodeId: node.id,
      })
    }
  }

  return connectors
}

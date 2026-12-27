import { describe, expect, it } from 'vitest'
import {
  getQuestAssignmentBookTab,
  getQuestCraftProfessionId,
} from '@/lib/bookOfKnowledge/getQuestAssignmentBookTab'

const itemsById = {
  'palm-log': {
    id: 'palm-log',
    name: 'Palm Log',
    icon: 'palmLog',
    type: 'profession' as const,
    subtype: 'woodcutting',
  },
  ring: {
    id: 'ring',
    name: 'Ring',
    icon: 'ring',
    type: 'equipment' as const,
    subtype: 'necklace' as const,
    rarity: 'uncommon' as const,
    tier: 0,
    gemSlots: 0,
    gems: [],
    bonuses: [],
  },
}

const professions = [
  {
    id: 'smithing',
    name: 'Smithing',
    kind: 'craft' as const,
    maxLevel: 100,
    baseExp: 10,
    expConst: 1.1,
    items: ['sand-bar-recipe'],
  },
]

describe('getQuestAssignmentBookTab', () => {
  it('maps assignment types to catalog tabs', () => {
    expect(getQuestAssignmentBookTab('kill', 'monkey', itemsById)).toBe('monsters')
    expect(getQuestAssignmentBookTab('gather', 'palm-log', itemsById)).toBe('items')
    expect(getQuestAssignmentBookTab('collect', 'ring', itemsById)).toBe('equipment')
    expect(getQuestAssignmentBookTab('craft', 'sand-bar-recipe', itemsById)).toBe('professions')
  })
})

describe('getQuestCraftProfessionId', () => {
  it('finds craft profession that owns a recipe id', () => {
    expect(getQuestCraftProfessionId('sand-bar-recipe', professions)).toBe('smithing')
    expect(getQuestCraftProfessionId('unknown', professions)).toBeUndefined()
  })
})
import { describe, expect, it } from 'vitest'
import { createBattleActorRuntime } from '@/lib/battle/createBattleActorRuntime'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { spendBattleSkillResource } from '@/lib/battle/spendBattleSkillResource'
import { createTestBattleCharacter } from '../../helpers/createTestBattleCharacter'

describe('spendBattleSkillResource', () => {
  it('subtracts the skill resource cost from the actor pool', () => {
    const actor = createBattleActorRuntime({
      combatant: createTestBattleCharacter({ resource: 50, maxResource: 100 }),
      startedAt: 0,
      skillsById: defaultSkillsById,
    })

    spendBattleSkillResource(actor, defaultSkillsById.blizzard)

    expect(actor.resource).toBe(49)
  })

  it('does nothing when the actor has no resource pool', () => {
    const actor = createBattleActorRuntime({
      combatant: createTestBattleCharacter({ resource: 0, maxResource: 0 }),
      startedAt: 0,
      skillsById: defaultSkillsById,
    })

    spendBattleSkillResource(actor, defaultSkillsById.blizzard)

    expect(actor.resource).toBe(0)
  })
})
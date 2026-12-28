import { describe, expect, it } from 'vitest'
import { commitBattleSkillUse } from '@/lib/battle/commitBattleSkillUse'
import { createBattleActorRuntime } from '@/lib/battle/createBattleActorRuntime'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { createTestBattleCharacter } from '../../helpers/createTestBattleCharacter'
import type { ChannelingSpellSkill } from '@/types/skills/skill'

describe('commitBattleSkillUse', () => {
  it('keeps a channeling caster busy for the channel duration', () => {
    const actor = createBattleActorRuntime({
      combatant: createTestBattleCharacter(),
      startedAt: 0,
      skillsById: defaultSkillsById,
    })
    const skill = defaultSkillsById.blizzard

    commitBattleSkillUse({
      actor,
      skill,
      at: 1_000,
      globalCooldownMs: 1_000,
    })

    expect(actor.busyUntil).toBe(11_000)
    expect(actor.gcdReadyAt).toBe(0)
    expect(actor.skillReadyAtById.blizzard).toBe(1_000)
  })

  it('starts a channel cooldown from the channel begin time', () => {
    const actor = createBattleActorRuntime({
      combatant: createTestBattleCharacter(),
      startedAt: 0,
      skillsById: defaultSkillsById,
    })
    const skill: ChannelingSpellSkill = {
      id: 'long-channel',
      name: 'Long Channel',
      icon: 'blizzard',
      skillType: 'channeling-spell',
      cooldown: 15_000,
      duration: 10_000,
      tickCount: 4,
      baseDmg: 8,
      coefficient: 0.5,
      scalingStat: 'int',
      resourceCost: 1,
    }

    commitBattleSkillUse({
      actor,
      skill,
      at: 2_000,
      globalCooldownMs: 1_000,
    })

    expect(actor.skillReadyAtById['long-channel']).toBe(17_000)
    expect(actor.busyUntil).toBe(12_000)
  })

  it('starts the global cooldown after applying a buff', () => {
    const actor = createBattleActorRuntime({
      combatant: createTestBattleCharacter(),
      startedAt: 0,
      skillsById: defaultSkillsById,
    })
    const skill = defaultSkillsById['battle-shout']

    commitBattleSkillUse({
      actor,
      skill,
      at: 500,
      globalCooldownMs: 1_000,
    })

    expect(actor.busyUntil).toBe(500)
    expect(actor.gcdReadyAt).toBe(1_500)
    expect(actor.skillReadyAtById['battle-shout']).toBe(500)
  })

  it('does not spend combat resource when a cast begins', () => {
    const actor = createBattleActorRuntime({
      combatant: createTestBattleCharacter({ resource: 50, maxResource: 100 }),
      startedAt: 0,
      skillsById: defaultSkillsById,
    })

    commitBattleSkillUse({
      actor,
      skill: defaultSkillsById.blizzard,
      at: 0,
      globalCooldownMs: 1_000,
    })

    expect(actor.resource).toBe(50)
  })
})
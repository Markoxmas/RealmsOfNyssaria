import { describe, expect, it } from 'vitest'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { selectPriorityBattleSkill } from '@/lib/battle/selectPriorityBattleSkill'

describe('selectPriorityBattleSkill', () => {
  it('returns the first ready casting or physical skill', () => {
    const skill = selectPriorityBattleSkill({
      loadout: ['crushing-blow', 'arcane-bolt', null, null, null],
      skillsById: defaultSkillsById,
      skillReadyAtById: {},
      nowMs: 0,
    })

    expect(skill?.id).toBe('crushing-blow')
  })

  it('skips a skill that is still on cooldown', () => {
    const skill = selectPriorityBattleSkill({
      loadout: ['crushing-blow', 'venom-cut', null, null, null],
      skillsById: defaultSkillsById,
      skillReadyAtById: { 'crushing-blow': 5_000 },
      nowMs: 1_000,
    })

    expect(skill?.id).toBe('venom-cut')
  })

  it('selects a ready channeling spell', () => {
    const skill = selectPriorityBattleSkill({
      loadout: ['blizzard', 'arcane-bolt', null, null, null],
      skillsById: defaultSkillsById,
      skillReadyAtById: {},
      nowMs: 0,
    })

    expect(skill?.id).toBe('blizzard')
  })

  it('selects a ready buff', () => {
    const skill = selectPriorityBattleSkill({
      loadout: ['battle-shout', 'arcane-bolt', null, null, null],
      skillsById: defaultSkillsById,
      skillReadyAtById: {},
      nowMs: 0,
    })

    expect(skill?.id).toBe('battle-shout')
  })

  it('skips a buff that is still active on the target', () => {
    const skill = selectPriorityBattleSkill({
      loadout: ['battle-shout', 'arcane-bolt', null, null, null],
      skillsById: defaultSkillsById,
      skillReadyAtById: {},
      nowMs: 1_000,
      activeBuffExpiresAtBySkillId: { 'battle-shout': 30_000 },
    })

    expect(skill?.id).toBe('arcane-bolt')
  })

  it('skips a DoT that is still active on the target', () => {
    const skill = selectPriorityBattleSkill({
      loadout: ['ignite', 'arcane-bolt', null, null, null],
      skillsById: defaultSkillsById,
      skillReadyAtById: {},
      nowMs: 1_000,
      activeDotExpiresAtBySkillId: { ignite: 12_000 },
    })

    expect(skill?.id).toBe('arcane-bolt')
  })
})

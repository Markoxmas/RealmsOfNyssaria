import { describe, expect, it } from 'vitest'
import { simulateBattle } from '@/lib/battle/simulateBattle'
import { createEmptySkillLoadout } from '@/lib/skills/createEmptySkillLoadout'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import { createTestBattleCharacter } from '../../helpers/createTestBattleCharacter'

function createSkillMonster(overrides?: Partial<BattleCombatant>): BattleCombatant {
  return {
    atk: 1,
    lowAtk: 1,
    highAtk: 1,
    atkIntervalMs: 10_000,
    hp: 10_000,
    maxHp: 10_000,
    def: 0,
    critRate: 0,
    critDamage: 0,
    blockRate: 0,
    absorb: 0,
    shield: 0,
    bloodsuck: 0,
    scalingStr: 1,
    scalingDex: 1,
    scalingInt: 1,
    skillLoadout: createEmptySkillLoadout(),
    ...overrides,
  }
}

function loadout(
  slot0: string | null,
  slot1: string | null = null,
  slot2: string | null = null,
): SkillLoadout {
  return [slot0, slot1, slot2, null, null]
}

describe('simulateBattle buffs', () => {
  it('applies a buff instantly and deals no damage on apply', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('battle-shout'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster(),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    const apply = result.events.find(
      (event) => event.attacker === 'character' && event.kind === 'buffApply',
    )

    expect(apply?.at).toBe(0)
    expect(apply?.damage).toBe(0)
    expect(apply?.buffExpiresAt).toBe(30_000)
  })

  it('waits the global cooldown after applying a buff before the next skill', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('battle-shout', 'crushing-blow'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster(),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    const apply = result.events.find((event) => event.kind === 'buffApply')
    const firstPhysical = result.events.find(
      (event) => event.attacker === 'character' && event.skillId === 'crushing-blow',
    )

    expect(apply?.at).toBe(0)
    expect(firstPhysical?.at).toBe(1_000)
  })

  it('does not reapply a buff while it is still active', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('battle-shout', 'arcane-bolt'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster(),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    const appliesBeforeExpire = result.events.filter(
      (event) => event.kind === 'buffApply' && event.at < 30_000,
    )
    const castsDuringBuff = result.events.filter(
      (event) => event.kind === 'castStart' && event.at > 0 && event.at < 30_000,
    )

    expect(appliesBeforeExpire).toHaveLength(1)
    expect(castsDuringBuff.length).toBeGreaterThan(0)
  })

  it('increases skill damage while a self-buff is active', () => {
    const unbuffed = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('crushing-blow'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster(),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })
    const buffed = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('battle-shout', 'crushing-blow'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster(),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    const unbuffedHit = unbuffed.events.find(
      (event) => event.attacker === 'character' && event.skillId === 'crushing-blow',
    )
    const buffedHit = buffed.events.find(
      (event) => event.attacker === 'character' && event.skillId === 'crushing-blow',
    )

    expect(buffedHit?.damage).toBeGreaterThan(unbuffedHit?.damage ?? 0)
  })

  it('keeps a self-buff on the character for the next kill', () => {
    const firstFight = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('battle-shout', 'crushing-blow'),
        lowAtk: 1,
        highAtk: 1,
        hp: 5000,
        maxHp: 5000,
      }),
      monster: createSkillMonster({ hp: 8, maxHp: 8 }),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    expect(firstFight.outcome).toBe('characterWon')
    expect(firstFight.characterSkillState.activeBuffs?.[0]?.skillId).toBe('battle-shout')

    const nextFight = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('battle-shout', 'crushing-blow'),
        lowAtk: 1,
        highAtk: 1,
        hp: firstFight.characterHp,
        maxHp: 5000,
      }),
      monster: createSkillMonster({ hp: 8, maxHp: 8 }),
      startedAt: firstFight.endedAt,
      battleIndex: 1,
      nextRandom: () => 0.5,
      characterSkillState: firstFight.characterSkillState,
    })

    const firstAction = nextFight.events.find((event) => event.attacker === 'character')
    expect(firstAction?.skillId).toBe('crushing-blow')
    expect(firstAction?.kind).toBe('hit')
  })

  it('carries transferable ignite without reapplying on the next monster', () => {
    const firstFight = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('ignite', 'crushing-blow'),
        lowAtk: 1,
        highAtk: 1,
        hp: 5000,
        maxHp: 5000,
      }),
      monster: createSkillMonster({ hp: 8, maxHp: 8 }),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    expect(firstFight.outcome).toBe('characterWon')
    expect(firstFight.characterSkillState.transferableDots?.[0]?.skillId).toBe('ignite')

    const nextFight = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('ignite', 'crushing-blow'),
        lowAtk: 1,
        highAtk: 1,
        hp: firstFight.characterHp,
        maxHp: 5000,
      }),
      monster: createSkillMonster({ hp: 8, maxHp: 8 }),
      startedAt: firstFight.endedAt,
      battleIndex: 1,
      nextRandom: () => 0.5,
      characterSkillState: firstFight.characterSkillState,
    })

    const igniteApplies = nextFight.events.filter(
      (event) => event.kind === 'dotApply' && event.skillId === 'ignite',
    )
    const firstIgniteTick = nextFight.events.find(
      (event) => event.kind === 'dotTick' && event.skillId === 'ignite',
    )

    expect(igniteApplies).toHaveLength(0)
    expect(firstIgniteTick).toBeDefined()
    expect((firstIgniteTick?.at ?? 0)).toBeLessThan(
      nextFight.events.find((event) => event.skillId === 'crushing-blow')?.at ?? Infinity,
    )
  })

  it('reapplies an enemy debuff on the next monster', () => {
    const firstFight = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('curse-of-weakness', 'crushing-blow'),
        lowAtk: 1,
        highAtk: 1,
        hp: 5000,
        maxHp: 5000,
      }),
      monster: createSkillMonster({ hp: 8, maxHp: 8 }),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    expect(firstFight.outcome).toBe('characterWon')
    expect(firstFight.characterSkillState.activeBuffs ?? []).toHaveLength(0)

    const nextFight = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('curse-of-weakness', 'crushing-blow'),
        lowAtk: 1,
        highAtk: 1,
        hp: firstFight.characterHp,
        maxHp: 5000,
      }),
      monster: createSkillMonster({ hp: 8, maxHp: 8 }),
      startedAt: firstFight.endedAt,
      battleIndex: 1,
      nextRandom: () => 0.5,
      characterSkillState: firstFight.characterSkillState,
    })

    const firstAction = nextFight.events.find((event) => event.attacker === 'character')
    expect(firstAction?.kind).toBe('buffApply')
    expect(firstAction?.skillId).toBe('curse-of-weakness')
  })
})

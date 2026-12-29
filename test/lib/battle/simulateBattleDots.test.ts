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

describe('simulateBattle DoTs', () => {
  it('applies a DoT instantly and ticks across its duration', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('ignite'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster(),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    const apply = result.events.find(
      (event) => event.attacker === 'character' && event.kind === 'dotApply',
    )
    const ticks = result.events.filter(
      (event) => event.attacker === 'character' && event.kind === 'dotTick',
    )

    expect(apply?.at).toBe(0)
    expect(apply?.damage).toBe(0)
    expect(ticks.slice(0, 4).map((event) => event.at)).toEqual([3_000, 6_000, 9_000, 12_000])
    expect(ticks[0]?.damage).toBeGreaterThan(0)
  })

  it('waits the global cooldown after applying a DoT before the next skill', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('ignite', 'crushing-blow'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster(),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    const apply = result.events.find((event) => event.kind === 'dotApply')
    const firstPhysical = result.events.find(
      (event) => event.attacker === 'character' && event.skillId === 'crushing-blow',
    )

    expect(apply?.at).toBe(0)
    expect(firstPhysical?.at).toBe(1_000)
  })

  it('applies a lower-slot DoT only after higher physical skills are on cooldown', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('venom-cut', 'crushing-blow', 'ignite'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster(),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    const characterActions = result.events.filter(
      (event) =>
        event.attacker === 'character' &&
        (event.kind === 'hit' || event.kind === 'dotApply'),
    )

    expect(characterActions[0]?.skillId).toBe('venom-cut')
    expect(characterActions[0]?.at).toBe(0)
    expect(characterActions[1]?.skillId).toBe('crushing-blow')
    expect(characterActions[1]?.at).toBe(1_000)
    expect(characterActions[2]?.skillId).toBe('ignite')
    expect(characterActions[2]?.kind).toBe('dotApply')
    expect(characterActions[2]?.at).toBe(2_000)
  })

  it('does not reapply a DoT while it is still ticking', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('ignite', 'arcane-bolt'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster(),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    const appliesBeforeExpire = result.events.filter(
      (event) => event.kind === 'dotApply' && event.at < 12_000,
    )
    const castsDuringDot = result.events.filter(
      (event) => event.kind === 'castStart' && event.at > 0 && event.at < 12_000,
    )

    expect(appliesBeforeExpire).toHaveLength(1)
    expect(castsDuringDot.length).toBeGreaterThan(0)
  })

  it('reapplies a DoT after it expires', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('ignite'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster(),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    const applies = result.events.filter(
      (event) => event.attacker === 'character' && event.kind === 'dotApply',
    )

    expect(applies[0]?.at).toBe(0)
    expect(applies[1]?.at).toBe(12_000)
  })

  it('carries transferable ignite into the next kill without reapplying', () => {
    const firstFight = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('ignite'),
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

    const nextFight = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('ignite'),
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

    expect(firstFight.characterSkillState.transferableDots?.[0]?.skillId).toBe('ignite')

    const firstAction = nextFight.events.find((event) => event.attacker === 'character')
    expect(firstAction?.kind).toBe('dotTick')
    expect(firstAction?.skillId).toBe('ignite')
  })

  it('starts the next kill by applying a non-transferable DoT again', () => {
    const firstFight = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('rend'),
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
    expect(firstFight.characterSkillState.transferableDots ?? []).toHaveLength(0)

    const nextFight = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('rend'),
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
    expect(firstAction?.kind).toBe('dotApply')
    expect(firstAction?.skillId).toBe('rend')
    expect(firstAction?.at).toBe(firstFight.endedAt)
  })
})

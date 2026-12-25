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

function loadout(slot0: string | null, slot1: string | null = null): SkillLoadout {
  return [slot0, slot1, null, null, null]
}

describe('simulateBattle skills', () => {
  it('lands a casting spell after its cast duration', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('arcane-bolt'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster(),
      startedAt: 1_000,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    const firstCharacterCast = result.events.find(
      (event) => event.attacker === 'character' && event.kind === 'castStart',
    )
    const firstCharacterHit = result.events.find(
      (event) => event.attacker === 'character' && event.kind !== 'castStart',
    )
    expect(firstCharacterCast?.at).toBe(1_000)
    expect(firstCharacterHit?.at).toBe(4_000)
  })

  it('uses the next slot when the priority skill is on cooldown', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('crushing-blow', 'venom-cut'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster(),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    const characterHits = result.events.filter(
      (event) => event.attacker === 'character' && event.kind !== 'castStart',
    )
    expect(characterHits[0]?.at).toBe(0)
    expect(characterHits[1]?.at).toBe(1_000)
  })

  it('waits the global cooldown between instant physical attacks', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('crushing-blow', 'venom-cut'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster({ hp: 80, maxHp: 80 }),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    const characterHits = result.events.filter(
      (event) => event.attacker === 'character' && event.damage > 0,
    )
    expect(characterHits.length).toBeGreaterThanOrEqual(2)
    expect(characterHits[1]!.at - characterHits[0]!.at).toBe(1_000)
  })

  it('cancels a pending cast when the caster dies first', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        hp: 5,
        maxHp: 5,
        skillLoadout: loadout('arcane-bolt'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster({
        skillLoadout: loadout('crushing-blow'),
        scalingStr: 40,
        hp: 10_000,
        maxHp: 10_000,
      }),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    expect(result.outcome).toBe('monsterWon')
    expect(
      result.events.some(
        (event) => event.attacker === 'character' && event.kind !== 'castStart',
      ),
    ).toBe(false)
  })

  it('does not reuse a physical skill on the next kill while its cooldown remains', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('venom-cut', 'arcane-bolt'),
        lowAtk: 1,
        highAtk: 1,
        hp: 5000,
        maxHp: 5000,
      }),
      monster: createSkillMonster({ hp: 40, maxHp: 40 }),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    expect(result.outcome).toBe('characterWon')
    expect(result.endedAt).toBe(4_000)
    expect(result.characterSkillState.skillReadyAtById['venom-cut']).toBe(6_000)

    const nextFight = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('venom-cut', 'arcane-bolt'),
        lowAtk: 1,
        highAtk: 1,
        hp: result.characterHp,
        maxHp: 5000,
      }),
      monster: createSkillMonster({ hp: 40, maxHp: 40 }),
      startedAt: result.endedAt,
      battleIndex: 1,
      nextRandom: () => 0.5,
      characterSkillState: result.characterSkillState,
    })

    const firstNextSkill = nextFight.events.find((event) => event.attacker === 'character')
    expect(firstNextSkill?.skillId).toBe('arcane-bolt')
    expect(firstNextSkill?.kind).toBe('castStart')
    expect(firstNextSkill?.at).toBe(4_000)
  })
})

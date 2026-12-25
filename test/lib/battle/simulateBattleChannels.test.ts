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

describe('simulateBattle channels', () => {
  it('starts a channel and ticks across its duration', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('blizzard'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster(),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    const start = result.events.find(
      (event) => event.attacker === 'character' && event.kind === 'castStart',
    )
    const ticks = result.events.filter(
      (event) => event.attacker === 'character' && event.kind === 'channelTick',
    )

    expect(start?.at).toBe(0)
    expect(start?.castEndsAt).toBe(10_000)
    expect(start?.damage).toBe(0)
    expect(ticks.slice(0, 4).map((event) => event.at)).toEqual([2_500, 5_000, 7_500, 10_000])
    expect(ticks[0]?.damage).toBeGreaterThan(0)
  })

  it('blocks other skills until the channel finishes', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('crushing-blow', 'blizzard'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster(),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    const channelStart = result.events.find(
      (event) => event.skillId === 'blizzard' && event.kind === 'castStart',
    )
    const physicalDuringChannel = result.events.filter(
      (event) =>
        event.attacker === 'character' &&
        event.skillId === 'crushing-blow' &&
        event.at > 1_000 &&
        event.at < 11_000,
    )
    const physicalAfterChannel = result.events.find(
      (event) =>
        event.attacker === 'character' &&
        event.skillId === 'crushing-blow' &&
        event.at >= 11_000,
    )

    expect(channelStart?.at).toBe(1_000)
    expect(physicalDuringChannel).toHaveLength(0)
    expect(physicalAfterChannel?.at).toBe(11_000)
  })

  it('uses a lower-slot channel only after higher skills are unavailable', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('venom-cut', 'crushing-blow', 'blizzard'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster(),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    const characterStarts = result.events.filter(
      (event) =>
        event.attacker === 'character' &&
        (event.kind === 'hit' || event.kind === 'castStart'),
    )

    expect(characterStarts[0]?.skillId).toBe('venom-cut')
    expect(characterStarts[0]?.at).toBe(0)
    expect(characterStarts[1]?.skillId).toBe('crushing-blow')
    expect(characterStarts[1]?.at).toBe(1_000)
    expect(characterStarts[2]?.skillId).toBe('blizzard')
    expect(characterStarts[2]?.kind).toBe('castStart')
    expect(characterStarts[2]?.at).toBe(2_000)
  })

  it('lets a DoT keep ticking while a channel is in progress', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('ignite', 'blizzard'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster(),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    const channelStart = result.events.find(
      (event) => event.skillId === 'blizzard' && event.kind === 'castStart',
    )
    const dotsDuringChannel = result.events.filter(
      (event) =>
        event.kind === 'dotTick' && event.at > 1_000 && event.at < 11_000,
    )

    expect(channelStart?.at).toBe(1_000)
    expect(dotsDuringChannel.length).toBeGreaterThan(0)
  })

  it('stops remaining channel ticks when the monster dies', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('blizzard'),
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

    const ticks = result.events.filter(
      (event) => event.attacker === 'character' && event.kind === 'channelTick',
    )

    expect(result.outcome).toBe('characterWon')
    expect(ticks.length).toBeGreaterThan(0)
    expect(ticks.length).toBeLessThan(4)
    expect(result.endedAt).toBeLessThan(10_000)
    expect(result.characterSkillState.busyUntil).toBe(result.endedAt)
  })

  it('cancels a channel when the caster dies first', () => {
    const result = simulateBattle({
      character: createTestBattleCharacter({
        hp: 5,
        maxHp: 5,
        skillLoadout: loadout('blizzard'),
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
        (event) => event.attacker === 'character' && event.kind === 'channelTick',
      ),
    ).toBe(false)
  })

  it('resumes remaining channel ticks from a mid-channel snapshot', () => {
    const first = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('blizzard'),
        lowAtk: 1,
        highAtk: 1,
      }),
      monster: createSkillMonster(),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0.5,
    })

    const prefix = first.events.filter((event) => event.at <= 4_000)
    const lastPrefix = prefix[prefix.length - 1]
    const resumed = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: loadout('blizzard'),
        lowAtk: 1,
        highAtk: 1,
        hp: lastPrefix?.characterHp ?? 5000,
        maxHp: 5000,
      }),
      monster: createSkillMonster({
        hp: lastPrefix?.monsterHp ?? 10_000,
        maxHp: 10_000,
      }),
      startedAt: 4_000,
      battleIndex: 0,
      nextRandom: () => 0.5,
      characterSkillState: {
        skillReadyAtById: { blizzard: 0 },
        gcdReadyAt: 0,
        busyUntil: 10_000,
      },
      activeChannels: [
        {
          skillId: 'blizzard',
          source: 'character',
          startedAt: 0,
          endsAt: 10_000,
          nextTickIndex: 2,
          tickCount: 4,
          duration: 10_000,
        },
      ],
    })

    const resumedTicks = resumed.events.filter(
      (event) => event.attacker === 'character' && event.kind === 'channelTick',
    )
    const resumedStarts = resumed.events.filter(
      (event) => event.attacker === 'character' && event.kind === 'castStart',
    )

    expect(resumedStarts[0]?.at).toBe(10_000)
    expect(resumedTicks.map((event) => event.at).slice(0, 3)).toEqual([5_000, 7_500, 10_000])
  })
})

import { describe, expect, it } from 'vitest'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { monsterToBattleCombatant } from '@/lib/battle/monsterToBattleCombatant'

describe('monsterToBattleCombatant', () => {
  it('maps monster combat fields and zeroes advanced defenses', () => {
    const monkey = defaultMonstersById.monkey

    expect(monsterToBattleCombatant(monkey)).toEqual({
      atk: monkey.atk,
      lowAtk: monkey.lowAtk,
      highAtk: monkey.highAtk,
      atkIntervalMs: monkey.speed,
      hp: monkey.hp,
      maxHp: monkey.hp,
      def: 0,
      critRate: 0,
      critDamage: 0,
      blockRate: 0,
      absorb: 0,
      shield: 0,
      bloodsuck: 0,
      scalingStr: monkey.atk,
      scalingDex: monkey.atk,
      scalingInt: monkey.atk,
      skillLoadout: ['crushing-blow', null, null, null, null],
    })
  })
})

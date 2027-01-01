import { describe, expect, it } from 'vitest'
import { isBossMonster } from '@/lib/monsters/isBossMonster'
import type { Monster } from '@/types/monsters/monster'

const baseMonster: Monster = {
  id: 'test',
  name: 'Test',
  image: 'test',
  level: 1,
  hp: 10,
  atk: 1,
  lowAtk: 1,
  highAtk: 1,
  lowGold: 0,
  highGold: 0,
  exp: 0,
  skills: ['arcane-bolt'],
}

describe('isBossMonster', () => {
  it('returns true when respawnInterval is valid', () => {
    expect(
      isBossMonster({
        ...baseMonster,
        respawnInterval: { unit: 'hour', amount: 1 },
      }),
    ).toBe(true)
  })

  it('returns false when respawnInterval is missing or invalid', () => {
    expect(isBossMonster(baseMonster)).toBe(false)
    expect(isBossMonster({ ...baseMonster, respawnInterval: { unit: 'hour', amount: 0 } })).toBe(
      false,
    )
  })
})
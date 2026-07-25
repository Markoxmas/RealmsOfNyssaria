import type { CharacterAttributeBonuses } from '@/types/character/characterAttributeBonuses'

export function createEmptyAttributeBonuses(): CharacterAttributeBonuses {
  return {
    str: 0,
    sta: 0,
    int: 0,
    dex: 0,
  }
}

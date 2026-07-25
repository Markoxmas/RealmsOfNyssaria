import { startingAttributeValue } from '@/lib/character/startingAttributeValue'
import type { CharacterAttributeId } from '@/types/character/characterAttributeId'

/** Level-1 attribute block (STR/STA/INT/DEX). */
export function createStartingAttributes(): Record<CharacterAttributeId, number> {
  return {
    str: startingAttributeValue,
    sta: startingAttributeValue,
    int: startingAttributeValue,
    dex: startingAttributeValue,
  }
}

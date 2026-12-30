import { getCharacterLevelingConfig } from '@/lib/game/getCharacterLevelingConfig'

export function isCharacterAtMaxLevel(level: number): boolean {
  return level >= getCharacterLevelingConfig().maxLevel
}
import { expRequiredForLevel } from '@/lib/character/expRequiredForLevel'
import { getCharacterLevelingConfig } from '@/lib/game/getCharacterLevelingConfig'

export function expRequiredForCharacterLevel(level: number): number {
  const { baseExp, expConst } = getCharacterLevelingConfig()
  return expRequiredForLevel(baseExp, expConst, level)
}
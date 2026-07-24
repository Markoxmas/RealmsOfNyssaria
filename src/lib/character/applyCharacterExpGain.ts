import { applyExpGain } from '@/lib/character/applyExpGain'
import type { Character } from '@/types/character/character'

/** Applies experience to a character and resolves level-ups. */
export function applyCharacterExpGain(character: Character, gainedExp: number): Character {
  const leveled = applyExpGain(
    {
      level: character.level,
      exp: character.exp,
      baseExp: character.baseExp,
      expConst: character.expConst,
      baseHp: character.baseHp,
      hpConst: character.hpConst,
      baseAtk: character.baseAtk,
      atkConst: character.atkConst,
      baseDef: character.baseDef,
      defConst: character.defConst,
      baseSpeed: character.baseSpeed,
      atkSpeed: character.atkSpeed,
      hp: character.hp,
      maxHp: character.totalHp,
      atk: character.atk,
      def: character.def,
      atkIntervalMs: 0,
    },
    gainedExp,
  )

  return {
    ...character,
    level: leveled.level,
    exp: leveled.exp,
    hp: leveled.hp,
    totalHp: leveled.maxHp,
    atk: leveled.atk,
    def: leveled.def,
  }
}

import { calculateAttackIntervalMs } from '@/lib/character/calculateAttackIntervalMs'
import { characterClassLabel } from '@/lib/character/characterClassLabel'
import { damageTypeLabel } from '@/lib/character/damageTypeLabel'
import { formatPercentStat } from '@/lib/character/formatPercentStat'
import { getClassDamageType } from '@/lib/character/getClassDamageType'
import type { Character } from '@/types/character/character'
import type { CharacterStatRow } from '@/types/character/characterStatRow'

/** Builds display rows for the character stats table. */
export function getCharacterStatRows(character: Character): CharacterStatRow[] {
  const attackIntervalMs = calculateAttackIntervalMs(character.baseSpeed, character.atkSpeed)

  return [
    { label: 'Class', value: characterClassLabel(character.classId) },
    { label: 'Damage type', value: damageTypeLabel(getClassDamageType(character.classId)) },
    { label: 'STR', value: String(character.str) },
    { label: 'STA', value: String(character.sta) },
    { label: 'INT', value: String(character.int) },
    { label: 'DEX', value: String(character.dex) },
    { label: 'ATK', value: String(character.atk) },
    { label: 'DEF', value: String(character.def) },
    { label: 'Max HP', value: String(character.totalHp) },
    { label: 'Base speed', value: `${character.baseSpeed} ms` },
    { label: 'Atk speed', value: formatPercentStat(character.atkSpeed) },
    { label: 'Attack interval', value: `${Math.round(attackIntervalMs)} ms` },
    { label: 'Crit rate', value: formatPercentStat(character.critRate) },
    { label: 'Crit damage', value: formatPercentStat(character.critDamage) },
    { label: 'Block rate', value: formatPercentStat(character.blockRate) },
    { label: 'Absorb', value: formatPercentStat(character.absorb) },
    { label: 'Shield', value: String(character.shield) },
    { label: 'Bloodsuck', value: formatPercentStat(character.bloodsuck) },
  ]
}

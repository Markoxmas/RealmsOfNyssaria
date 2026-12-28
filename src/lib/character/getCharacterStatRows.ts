import { defaultItemsById } from '@/config/default/loaders/items'
import { calculateAttackIntervalMs } from '@/lib/character/calculateAttackIntervalMs'
import { characterClassLabel } from '@/lib/character/characterClassLabel'
import { characterSubclassLabel } from '@/lib/character/characterSubclassLabel'
import { getGameClass } from '@/lib/character/getGameClass'
import { formatPercentStat } from '@/lib/character/formatPercentStat'
import { getEquipmentAttributeBonuses } from '@/lib/character/getEquipmentAttributeBonuses'
import type { Character } from '@/types/character/character'
import type { CharacterStatRow } from '@/types/character/characterStatRow'

function formatAttributeWithBonus(base: number, bonus: number): string {
  if (bonus === 0) {
    return String(base)
  }

  return `${base + bonus} (${base} + ${bonus})`
}

/** Builds display rows for the character stats table. */
export function getCharacterStatRows(character: Character): CharacterStatRow[] {
  const attackIntervalMs = calculateAttackIntervalMs(character.baseSpeed, character.atkSpeed)
  const bonuses = getEquipmentAttributeBonuses(character.equipment, defaultItemsById)
  const resourceName = getGameClass(character.classId).combatResource.name

  return [
    { label: 'Class', value: characterClassLabel(character.classId) },
    {
      label: 'Subclass',
      value: character.subclassId ? characterSubclassLabel(character.subclassId) : '—',
    },
    { label: 'STR', value: formatAttributeWithBonus(character.str, bonuses.str) },
    { label: 'STA', value: formatAttributeWithBonus(character.sta, bonuses.sta) },
    { label: 'INT', value: formatAttributeWithBonus(character.int, bonuses.int) },
    { label: 'DEX', value: formatAttributeWithBonus(character.dex, bonuses.dex) },
    { label: 'ATK', value: String(character.atk) },
    { label: 'DEF', value: String(character.def) },
    { label: 'Max HP', value: String(character.totalHp) },
    { label: `Max ${resourceName}`, value: String(character.totalResource) },
    { label: 'Base speed', value: `${character.baseSpeed} ms` },
    { label: 'Atk speed', value: formatPercentStat(character.atkSpeed) },
    { label: 'Attack interval', value: `${Math.round(attackIntervalMs)} ms` },
    { label: 'Crit rate', value: formatPercentStat(character.critRate) },
    { label: 'Crit damage', value: formatPercentStat(character.critDamage) },
    { label: 'Block rate', value: formatPercentStat(character.blockRate) },
    { label: 'Absorb', value: formatPercentStat(character.absorb) },
    { label: 'Shield', value: String(character.shield) },
    { label: 'Bloodsuck', value: formatPercentStat(character.bloodsuck) },
    { label: 'Travel speed', value: String(character.travelSpeed) },
  ]
}

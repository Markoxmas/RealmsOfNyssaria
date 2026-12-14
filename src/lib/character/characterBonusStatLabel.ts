import type { CharacterBonusStatId } from '@/types/character/characterBonusStatId'

const characterBonusStatLabels: Record<CharacterBonusStatId, string> = {
  str: 'STR',
  sta: 'STA',
  dex: 'DEX',
  int: 'INT',
  atk: 'ATK',
  def: 'DEF',
  critRate: 'Crit Rate',
  critDamage: 'Critical Damage',
  atkSpeed: 'Attack Speed',
  absorb: 'Absorb',
  bloodsuck: 'Bloodsuck',
  travelSpeed: 'Travel Speed',
}

/** Player-facing label for gem / enchantment stat ids. */
export function characterBonusStatLabel(statId: CharacterBonusStatId): string {
  return characterBonusStatLabels[statId]
}
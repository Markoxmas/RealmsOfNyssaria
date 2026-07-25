import type { CharacterClassId } from '@/types/character/characterClassId'

const characterClassLabels: Record<CharacterClassId, string> = {
  warrior: 'Warrior',
  mage: 'Mage',
  ranger: 'Ranger',
}

export function characterClassLabel(classId: CharacterClassId): string {
  return characterClassLabels[classId]
}

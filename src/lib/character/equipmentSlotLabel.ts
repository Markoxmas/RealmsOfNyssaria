import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'

const equipmentSlotLabels: Record<EquipmentSlotId, string> = {
  mount: 'Mount',
  necklace: 'Necklace',
  ring1: 'Ring',
  ring2: 'Ring',
  head: 'Head',
  shoulder: 'Shoulder',
  chest: 'Chest',
  hands: 'Hands',
  legs: 'Legs',
  mainHand: 'Main Hand',
  offHand: 'Off Hand',
  cloak: 'Cloak',
  shoes: 'Shoes',
  trinket: 'Trinket',
}

export function equipmentSlotLabel(slotId: EquipmentSlotId): string {
  return equipmentSlotLabels[slotId]
}

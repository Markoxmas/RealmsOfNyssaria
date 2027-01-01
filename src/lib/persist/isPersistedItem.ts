import { isPersistedCharacterStatBonus } from '@/lib/persist/isPersistedCharacterStatBonus'
import type { Item } from '@/types/items/item'

function isItemBase(value: Record<string, unknown>): boolean {
  return (
    typeof value.id === 'string' &&
    value.id.length > 0 &&
    typeof value.name === 'string' &&
    typeof value.icon === 'string' &&
    (value.maxStack === undefined ||
      (typeof value.maxStack === 'number' &&
        Number.isInteger(value.maxStack) &&
        value.maxStack > 0))
  )
}

function isPersistedProfessionItem(value: Record<string, unknown>): boolean {
  return (
    value.type === 'profession' &&
    typeof value.subtype === 'string' &&
    (value.duration === undefined ||
      (typeof value.duration === 'number' && Number.isFinite(value.duration) && value.duration > 0)) &&
    (value.exp === undefined ||
      (typeof value.exp === 'number' && Number.isInteger(value.exp) && value.exp >= 0)) &&
    (value.level === undefined ||
      (typeof value.level === 'number' && Number.isInteger(value.level) && value.level > 0))
  )
}

function isPersistedEquipmentItem(value: Record<string, unknown>): boolean {
  return (
    value.type === 'equipment' &&
    typeof value.subtype === 'string' &&
    typeof value.rarity === 'string' &&
    typeof value.tier === 'number' &&
    Number.isInteger(value.tier) &&
    value.tier >= 0 &&
    typeof value.gemSlots === 'number' &&
    Number.isInteger(value.gemSlots) &&
    value.gemSlots >= 0 &&
    Array.isArray(value.gems) &&
    value.gems.every((gemId) => typeof gemId === 'string') &&
    (value.enchantment === undefined || typeof value.enchantment === 'string') &&
    (value.fusion === undefined ||
      (typeof value.fusion === 'number' && Number.isInteger(value.fusion) && value.fusion > 0)) &&
    (value.fusionLevel === undefined ||
      (typeof value.fusionLevel === 'number' &&
        Number.isInteger(value.fusionLevel) &&
        value.fusionLevel >= 0)) &&
    Array.isArray(value.bonuses) &&
    value.bonuses.every(isPersistedCharacterStatBonus)
  )
}

function isPersistedQuestItem(value: Record<string, unknown>): boolean {
  return value.type === 'quest' && (value.subtype === undefined || typeof value.subtype === 'string')
}

function isPersistedConsumableItem(value: Record<string, unknown>): boolean {
  return (
    value.type === 'consumable' &&
    (value.resourceId === 'hp' ||
      value.resourceId === 'mp' ||
      value.resourceId === 'rage' ||
      value.resourceId === 'energy') &&
    typeof value.restoreAmount === 'number' &&
    Number.isFinite(value.restoreAmount) &&
    value.restoreAmount > 0 &&
    typeof value.cooldown === 'number' &&
    Number.isFinite(value.cooldown) &&
    value.cooldown >= 0
  )
}

function isPersistedGemItem(value: Record<string, unknown>): boolean {
  return value.type === 'gem' && isPersistedCharacterStatBonus(value.bonus)
}

function isPersistedEnchantmentItem(value: Record<string, unknown>): boolean {
  return (
    value.type === 'enchantment' &&
    Array.isArray(value.equipment) &&
    value.equipment.every((subtype) => typeof subtype === 'string') &&
    Array.isArray(value.bonuses) &&
    value.bonuses.every(isPersistedCharacterStatBonus)
  )
}

/** Structural validation for a serialized runtime item (config id need not still exist). */
export function isPersistedItem(value: unknown): value is Item {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const item = value as Record<string, unknown>
  if (!isItemBase(item)) {
    return false
  }

  switch (item.type) {
    case 'profession':
      return isPersistedProfessionItem(item)
    case 'equipment':
      return isPersistedEquipmentItem(item)
    case 'quest':
      return isPersistedQuestItem(item)
    case 'consumable':
      return isPersistedConsumableItem(item)
    case 'gem':
      return isPersistedGemItem(item)
    case 'enchantment':
      return isPersistedEnchantmentItem(item)
    default:
      return false
  }
}
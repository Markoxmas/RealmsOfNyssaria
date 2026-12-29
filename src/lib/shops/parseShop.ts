import { isShopRefreshCadence } from '@/lib/shops/isShopRefreshCadence'
import { isShopWeekday } from '@/lib/shops/isShopWeekday'
import { parseShopSlotGrid } from '@/lib/shops/parseShopSlotGrid'
import { parseShopSlotOffers } from '@/lib/shops/parseShopSlotOffers'
import type { Shop } from '@/types/shops/shop'

export function parseShop(value: unknown): Shop | null {
  if (typeof value !== 'object' || value === null) {
    return null
  }

  const record = value as Record<string, unknown>
  if (typeof record.id !== 'string' || record.id.length === 0) {
    return null
  }
  if (typeof record.merchantName !== 'string' || record.merchantName.length === 0) {
    return null
  }
  if (typeof record.image !== 'string' || record.image.length === 0) {
    return null
  }

  const slotGrid = parseShopSlotGrid(record.slotGrid)
  if (!slotGrid) {
    return null
  }

  if (!isShopRefreshCadence(record.refresh)) {
    return null
  }

  if (record.refresh === 'weekly') {
    if (!isShopWeekday(record.refreshWeekday)) {
      return null
    }
  } else if (record.refreshWeekday !== undefined) {
    return null
  }

  if (!Array.isArray(record.slots)) {
    return null
  }

  const expectedSlotCount = slotGrid[0] * slotGrid[1]
  if (record.slots.length !== expectedSlotCount) {
    return null
  }

  const slots = []
  for (const slotValue of record.slots) {
    const offers = parseShopSlotOffers(slotValue)
    if (!offers) {
      return null
    }
    slots.push(offers)
  }

  const shop: Shop = {
    id: record.id,
    merchantName: record.merchantName,
    image: record.image,
    slotGrid,
    refresh: record.refresh,
    slots,
  }

  if (record.refresh === 'weekly' && isShopWeekday(record.refreshWeekday)) {
    shop.refreshWeekday = record.refreshWeekday
  }

  return shop
}

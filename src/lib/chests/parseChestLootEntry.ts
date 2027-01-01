import type { ChestLootEntry } from '@/types/chests/chestLootEntry'
import type { Currency } from '@/types/currency/currency'
import type { Item } from '@/types/items/item'

function parseDropRate(value: unknown, context: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 1) {
    throw new Error(`${context} dropRate must be a number from 0 to 1.`)
  }
  return value
}

function parseAmount(value: unknown, context: string): number {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 1) {
    throw new Error(`${context} amount must be a positive integer.`)
  }
  return value
}

export function parseChestLootEntry(
  value: unknown,
  context: string,
  itemsById: Readonly<Record<string, Item>>,
  currenciesById: Readonly<Record<string, Currency>>,
): ChestLootEntry {
  if (typeof value !== 'object' || value === null) {
    throw new Error(`${context} must be an object with id, dropRate, and amount.`)
  }

  const raw = value as Record<string, unknown>
  if (typeof raw.id !== 'string' || raw.id.length === 0) {
    throw new Error(`${context} requires a non-empty id.`)
  }

  const dropRate = parseDropRate(raw.dropRate, context)
  const amount = parseAmount(raw.amount, context)

  if (currenciesById[raw.id]) {
    return { kind: 'gold', dropRate, amount }
  }

  if (itemsById[raw.id]) {
    return { kind: 'item', itemId: raw.id, dropRate, amount }
  }

  throw new Error(`${context} id "${raw.id}" is not a known item or currency.`)
}
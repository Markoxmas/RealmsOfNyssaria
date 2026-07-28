import currencyYaml from '../yaml/currency.yaml?raw'
import { parseCurrenciesConfig } from '@/lib/currency/parseCurrenciesConfig'
import type { Currency } from '@/types/currency/currency'

export const defaultCurrenciesConfig = parseCurrenciesConfig(currencyYaml)

export const defaultCurrenciesById: Record<string, Currency> = Object.fromEntries(
  defaultCurrenciesConfig.currencies.map((currency) => [currency.id, currency]),
)

const resolvedGoldCurrency = defaultCurrenciesById.gold
if (!resolvedGoldCurrency) {
  throw new Error('Currency config must include gold.')
}

export const goldCurrency = resolvedGoldCurrency

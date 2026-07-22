import { parse } from 'yaml'
import type { Currency } from '@/types/currency/currency'
import type { CurrenciesConfig } from '@/types/currency/currenciesConfig'

type RawCurrenciesConfig = {
  currencies?: unknown
}

function isCurrency(value: unknown): value is Currency {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const currency = value as Record<string, unknown>

  return (
    typeof currency.id === 'string' &&
    currency.id.length > 0 &&
    typeof currency.name === 'string' &&
    currency.name.length > 0 &&
    typeof currency.icon === 'string' &&
    currency.icon.length > 0
  )
}

export function parseCurrenciesConfig(yamlText: string): CurrenciesConfig {
  const raw = parse(yamlText) as RawCurrenciesConfig

  if (!Array.isArray(raw.currencies) || !raw.currencies.every(isCurrency)) {
    throw new Error('Currency config "currencies" must be an array of currencies.')
  }

  const ids = raw.currencies.map((currency) => currency.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('Currency config currency ids must be unique.')
  }

  return {
    currencies: raw.currencies,
  }
}

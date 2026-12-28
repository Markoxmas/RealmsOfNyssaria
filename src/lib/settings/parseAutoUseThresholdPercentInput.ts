import {
  maxAutoUseThresholdPercent,
  minAutoUseThresholdPercent,
} from '@/features/settings/settingsSlice'

/** Parses user input into a whole-number percent in [1, 100], or null if invalid. */
export function parseAutoUseThresholdPercentInput(raw: string): number | null {
  const trimmed = raw.trim()
  if (trimmed.length === 0 || !/^\d+$/.test(trimmed)) {
    return null
  }

  const value = Number(trimmed)
  if (
    !Number.isInteger(value) ||
    value < minAutoUseThresholdPercent ||
    value > maxAutoUseThresholdPercent
  ) {
    return null
  }

  return value
}
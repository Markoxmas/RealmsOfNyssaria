import { formatPercentStat } from '@/lib/character/formatPercentStat'

export function formatEquipModalIntegerValue(value: number): string {
  return String(Math.round(value))
}

export function formatEquipModalIntegerDelta(delta: number): string {
  const rounded = Math.round(delta)
  if (rounded === 0) {
    return ''
  }

  return rounded > 0 ? `(+${rounded})` : `(${rounded})`
}

export function formatEquipModalPercentDelta(deltaFraction: number): string {
  const percentPoints = deltaFraction * 100
  if (Math.abs(percentPoints) < 0.005) {
    return ''
  }

  const sign = percentPoints > 0 ? '+' : ''
  return `(${sign}${percentPoints.toFixed(2)}%)`
}

export { formatPercentStat as formatEquipModalPercentValue }
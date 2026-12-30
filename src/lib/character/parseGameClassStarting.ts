import type { GameClassStarting } from '@/types/character/gameClassStarting'

function isPositiveFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
}

function isNonNegativeFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

export function parseGameClassStarting(value: unknown): GameClassStarting | null {
  if (typeof value !== 'object' || value === null) {
    return null
  }

  const record = value as Record<string, unknown>
  const str = record.str
  const sta = record.sta
  const int = record.int
  const dex = record.dex
  const baseHp = record.baseHp
  const hpConst = record.hpConst
  const baseAtk = record.baseAtk
  const atkConst = record.atkConst
  const lowAtk = record.lowAtk
  const highAtk = record.highAtk
  const baseDef = record.baseDef
  const defConst = record.defConst
  const baseSpeed = record.baseSpeed
  const resourceConst = record.resourceConst
  const baseCritRate = record.baseCritRate
  const baseCritDamage = record.baseCritDamage
  const baseAtkSpeed = record.baseAtkSpeed
  const baseAbsorb = record.baseAbsorb
  const baseBloodsuck = record.baseBloodsuck

  if (
    !isPositiveInteger(str) ||
    !isPositiveInteger(sta) ||
    !isPositiveInteger(int) ||
    !isPositiveInteger(dex) ||
    !isPositiveInteger(baseHp) ||
    !isPositiveFiniteNumber(hpConst) ||
    !isPositiveInteger(baseAtk) ||
    !isPositiveFiniteNumber(atkConst) ||
    !isPositiveFiniteNumber(lowAtk) ||
    !isPositiveFiniteNumber(highAtk) ||
    !isNonNegativeFiniteNumber(baseDef) ||
    !isPositiveFiniteNumber(defConst) ||
    !isPositiveInteger(baseSpeed) ||
    !isPositiveFiniteNumber(resourceConst) ||
    !isNonNegativeFiniteNumber(baseCritRate) ||
    !isNonNegativeFiniteNumber(baseCritDamage) ||
    !isNonNegativeFiniteNumber(baseAtkSpeed) ||
    !isNonNegativeFiniteNumber(baseAbsorb) ||
    !isNonNegativeFiniteNumber(baseBloodsuck)
  ) {
    return null
  }

  return {
    str,
    sta,
    int,
    dex,
    baseHp,
    hpConst,
    baseAtk,
    atkConst,
    lowAtk,
    highAtk,
    baseDef,
    defConst,
    baseSpeed,
    resourceConst,
    baseCritRate,
    baseCritDamage,
    baseAtkSpeed,
    baseAbsorb,
    baseBloodsuck,
  }
}
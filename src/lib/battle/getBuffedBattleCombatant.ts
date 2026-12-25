import { applyBattleStatAmount } from '@/lib/battle/applyBattleStatAmount'
import { clampBattleCombatStat } from '@/lib/battle/clampBattleCombatStat'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { BattleAttacker } from '@/types/battle/battleAttacker'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { CharacterBonusStatId } from '@/types/character/characterBonusStatId'

function readCombatStat(combatant: BattleCombatant, stat: CharacterBonusStatId): number | null {
  switch (stat) {
    case 'str':
      return combatant.scalingStr
    case 'dex':
      return combatant.scalingDex
    case 'int':
      return combatant.scalingInt
    case 'atk':
      return combatant.atk
    case 'def':
      return combatant.def
    case 'critRate':
      return combatant.critRate
    case 'critDamage':
      return combatant.critDamage
    case 'absorb':
      return combatant.absorb
    case 'bloodsuck':
      return combatant.bloodsuck
    default:
      return null
  }
}

function writeCombatStat(
  combatant: BattleCombatant,
  stat: CharacterBonusStatId,
  value: number,
): void {
  switch (stat) {
    case 'str':
      combatant.scalingStr = value
      return
    case 'dex':
      combatant.scalingDex = value
      return
    case 'int':
      combatant.scalingInt = value
      return
    case 'atk':
      combatant.atk = value
      return
    case 'def':
      combatant.def = value
      return
    case 'critRate':
      combatant.critRate = value
      return
    case 'critDamage':
      combatant.critDamage = value
      return
    case 'absorb':
      combatant.absorb = value
      return
    case 'bloodsuck':
      combatant.bloodsuck = value
      return
    default:
      return
  }
}

/** Combatant snapshot with every still-active buff on `target` applied. */
export function getBuffedBattleCombatant(args: {
  base: BattleCombatant
  buffs: ActiveBattleBuff[]
  target: BattleAttacker
  nowMs: number
}): BattleCombatant {
  const combatant: BattleCombatant = {
    ...args.base,
    skillLoadout: [...args.base.skillLoadout],
  }

  const amountsByStat = new Map<CharacterBonusStatId, number[]>()

  for (const buff of args.buffs) {
    if (buff.target !== args.target || buff.expiresAt <= args.nowMs) {
      continue
    }

    for (const entry of buff.affectedStats) {
      const amounts = amountsByStat.get(entry.stat) ?? []
      amounts.push(entry.amount)
      amountsByStat.set(entry.stat, amounts)
    }
  }

  for (const [stat, amounts] of amountsByStat) {
    const baseValue = readCombatStat(combatant, stat)
    if (baseValue === null) {
      continue
    }

    let next = baseValue
    for (const amount of amounts) {
      if (Math.abs(amount) > 1) {
        next = applyBattleStatAmount(next, amount)
      }
    }
    for (const amount of amounts) {
      if (Math.abs(amount) <= 1) {
        next = applyBattleStatAmount(next, amount)
      }
    }

    writeCombatStat(combatant, stat, clampBattleCombatStat(stat, next))
  }

  return combatant
}

import { getDotTickAtMs } from '@/lib/battle/getDotTickAtMs'
import { pendingCombatActionAt } from '@/lib/battle/pendingCombatActionAt'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleConsumableSimState } from '@/types/battle/battleConsumableSimState'
import type { BattleSimulationStep } from '@/types/battle/battleSimulationStep'

function isSoonerStep(
  candidate: BattleSimulationStep,
  current: BattleSimulationStep | null,
): boolean {
  if (current === null) {
    return true
  }

  if (candidate.at < current.at) {
    return true
  }

  if (candidate.at > current.at) {
    return false
  }

  const rank = { dotTick: 0, consumable: 1, character: 2, monster: 3 }
  return rank[candidate.kind] < rank[current.kind]
}

/**
 * Picks the soonest combat step.
 * DoT ticks win ties so a pulse can kill before a new skill starts at the same time.
 */
export function pickNextBattleSimulationStep(args: {
  character: BattleActorRuntime
  monster: BattleActorRuntime
  dots: ActiveBattleDot[]
  consumables?: BattleConsumableSimState
}): BattleSimulationStep | null {
  let soonest: BattleSimulationStep | null = null

  if (args.consumables?.nextCheckAt !== null && args.consumables?.nextCheckAt !== undefined) {
    const consumableStep: BattleSimulationStep = {
      kind: 'consumable',
      at: args.consumables.nextCheckAt,
    }
    soonest = consumableStep
  }

  const characterAt = pendingCombatActionAt(args.character)
  if (Number.isFinite(characterAt)) {
    const characterStep: BattleSimulationStep = { kind: 'character', at: characterAt }
    if (isSoonerStep(characterStep, soonest)) {
      soonest = characterStep
    }
  }

  const monsterAt = pendingCombatActionAt(args.monster)
  if (Number.isFinite(monsterAt)) {
    const monsterStep: BattleSimulationStep = { kind: 'monster', at: monsterAt }
    if (isSoonerStep(monsterStep, soonest)) {
      soonest = monsterStep
    }
  }

  for (let dotIndex = 0; dotIndex < args.dots.length; dotIndex += 1) {
    const dot = args.dots[dotIndex]
    if (!dot || dot.nextTickIndex > dot.tickCount) {
      continue
    }

    const tickStep: BattleSimulationStep = {
      kind: 'dotTick',
      at: getDotTickAtMs({
        appliedAt: dot.appliedAt,
        duration: dot.duration,
        tickCount: dot.tickCount,
        tickIndex: dot.nextTickIndex,
      }),
      dotIndex,
    }

    if (isSoonerStep(tickStep, soonest)) {
      soonest = tickStep
    }
  }

  return soonest
}

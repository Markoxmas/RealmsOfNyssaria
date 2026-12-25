import { getDotTickAtMs } from '@/lib/battle/getDotTickAtMs'
import { pendingCombatActionAt } from '@/lib/battle/pendingCombatActionAt'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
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

  const rank = { dotTick: 0, character: 1, monster: 2 }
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
}): BattleSimulationStep | null {
  let soonest: BattleSimulationStep | null = null

  const characterAt = pendingCombatActionAt(args.character)
  if (Number.isFinite(characterAt)) {
    soonest = { kind: 'character', at: characterAt }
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

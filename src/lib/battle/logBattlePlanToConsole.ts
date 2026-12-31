import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleOutcome } from '@/types/battle/battleOutcome'

function formatBattlePlanLine(event: BattleEvent, fightStartedAt: number): string {
  const tSec = ((event.at - fightStartedAt) / 1000).toFixed(2)
  const who = event.attacker
  const skill = event.skillId ?? 'auto'

  if (event.kind === 'castStart') {
    const landSec =
      event.castEndsAt === undefined
        ? '?'
        : ((event.castEndsAt - fightStartedAt) / 1000).toFixed(2)
    return `  +${tSec}s ${who} castStart ${skill} (ends +${landSec}s) | char ${event.characterHp}/${event.characterMaxHp} mon ${event.monsterHp}`
  }

  if (event.kind === 'buffApply') {
    const expireSec =
      event.buffExpiresAt === undefined
        ? '?'
        : ((event.buffExpiresAt - fightStartedAt) / 1000).toFixed(2)
    return `  +${tSec}s ${who} buffApply ${skill} (expires +${expireSec}s) | char ${event.characterHp}/${event.characterMaxHp} mon ${event.monsterHp}`
  }

  if (event.kind === 'dotApply') {
    const expireSec =
      event.dotExpiresAt === undefined
        ? '?'
        : ((event.dotExpiresAt - fightStartedAt) / 1000).toFixed(2)
    return `  +${tSec}s ${who} dotApply ${skill} (expires +${expireSec}s) | char ${event.characterHp}/${event.characterMaxHp} mon ${event.monsterHp}`
  }

  if (event.kind === 'channelTick') {
    const flags = [
      event.isCrit ? 'CRIT' : null,
      event.isBlocked ? 'BLOCK' : null,
      event.heal > 0 ? `heal ${event.heal}` : null,
    ]
      .filter(Boolean)
      .join(' ')
    const suffix = flags.length > 0 ? ` [${flags}]` : ''
    return `  +${tSec}s ${who} channelTick ${skill} dmg ${event.damage}${suffix} | char ${event.characterHp}/${event.characterMaxHp} mon ${event.monsterHp}`
  }

  if (event.kind === 'dotTick') {
    const flags = [
      event.isCrit ? 'CRIT' : null,
      event.isBlocked ? 'BLOCK' : null,
      event.heal > 0 ? `heal ${event.heal}` : null,
    ]
      .filter(Boolean)
      .join(' ')
    const suffix = flags.length > 0 ? ` [${flags}]` : ''
    return `  +${tSec}s ${who} dotTick ${skill} dmg ${event.damage}${suffix} | char ${event.characterHp}/${event.characterMaxHp} mon ${event.monsterHp}`
  }

  const flags = [
    event.isCrit ? 'CRIT' : null,
    event.isBlocked ? 'BLOCK' : null,
    event.heal > 0 ? `heal ${event.heal}` : null,
  ]
    .filter(Boolean)
    .join(' ')

  const suffix = flags.length > 0 ? ` [${flags}]` : ''

  return `  +${tSec}s ${who} hit ${skill} dmg ${event.damage}${suffix} | char ${event.characterHp}/${event.characterMaxHp} mon ${event.monsterHp}`
}

/** Debug helper: prints the precomputed event timeline for one simulated fight. */
export function logBattlePlanToConsole(args: {
  battleIndex: number
  startedAt: number
  endedAt: number
  outcome: BattleOutcome
  events: BattleEvent[]
}): void {
  if (!import.meta.env.DEV || import.meta.env.MODE === 'test') {
    return
  }

  const durationSec = ((args.endedAt - args.startedAt) / 1000).toFixed(2)
  const header = `[Battle plan] fight #${args.battleIndex + 1} → ${args.outcome} (${durationSec}s, ${args.events.length} events)`

  if (args.events.length === 0) {
    console.log(header, '(no events)')
    return
  }

  const lines = args.events.map((event) => formatBattlePlanLine(event, args.startedAt))
  console.log(`${header}\n${lines.join('\n')}`)
  console.log('[Battle plan] raw events', args.events)
}
import type { ActiveBattleChannel } from '@/types/battle/activeBattleChannel'

/** Copies channel runtime so a resumed fight can keep ticking independently. */
export function cloneActiveBattleChannels(
  channels: ActiveBattleChannel[] | undefined,
): ActiveBattleChannel[] {
  return (channels ?? []).map((channel) => ({ ...channel }))
}

import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'

/** Removes buffs on the monster after that fight ends; character buffs stay. */
export function dropMonsterTargetedBattleBuffs(buffs: ActiveBattleBuff[]): void {
  for (let index = buffs.length - 1; index >= 0; index -= 1) {
    if (buffs[index]?.target === 'monster') {
      buffs.splice(index, 1)
    }
  }
}

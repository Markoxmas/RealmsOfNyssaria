import { removeNonTransferableBattleDots } from '@/lib/battle/removeNonTransferableBattleDots'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { Skill } from '@/types/skills/skill'

/** Clears in-fight DoTs when someone dies; transferable enemy DoTs stay on a character win. */
export function clearBattleDotsOnFightEnd(args: {
  dots: ActiveBattleDot[]
  skillsById: Record<string, Skill>
  characterWon: boolean
}): void {
  if (args.characterWon) {
    removeNonTransferableBattleDots(args.dots, args.skillsById)
    return
  }

  args.dots.length = 0
}
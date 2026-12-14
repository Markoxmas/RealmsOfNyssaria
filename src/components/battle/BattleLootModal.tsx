import { TaskCompletionRewardsModal } from '@/components/tasks/TaskCompletionRewardsModal'
import type { BattleTaskDrops } from '@/types/tasks/battleTaskDrops'

type BattleLootModalProps = {
  monsterName: string
  drops: BattleTaskDrops
  onCollect: () => void
}

export function BattleLootModal({ monsterName, drops, onCollect }: BattleLootModalProps) {
  return (
    <TaskCompletionRewardsModal
      title="Loot"
      subtitle={`From ${monsterName}`}
      rewards={{
        sourceLabel: monsterName,
        gold: drops.gold,
        items: drops.items,
        professionExp: [],
      }}
      onCollect={onCollect}
    />
  )
}
import { QuestRewardCell } from '@/components/quests/QuestRewardCell'
import type { QuestReward } from '@/types/quests/questReward'

type QuestRewardListProps = {
  rewards: QuestReward[]
  exp: number
}

export function QuestRewardList({ rewards, exp }: QuestRewardListProps) {
  return (
    <div className="flex flex-col gap-3">
      {rewards.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {rewards.map((reward) => (
            <QuestRewardCell key={`${reward.id}-${reward.amount}`} reward={reward} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-stone-400">No item rewards.</p>
      )}
      <p className="text-sm text-stone-300">+{exp} exp</p>
    </div>
  )
}

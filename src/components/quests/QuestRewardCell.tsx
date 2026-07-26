import { defaultItemsById } from '@/config/default/items'
import { itemIconUrl } from '@/lib/inventory/itemIconUrl'
import type { QuestReward } from '@/types/quests/questReward'

type QuestRewardCellProps = {
  reward: QuestReward
}

export function QuestRewardCell({ reward }: QuestRewardCellProps) {
  const item = defaultItemsById[reward.id]
  const name = item?.name ?? reward.id
  const icon = item?.icon ?? reward.id

  return (
    <div
      className="relative aspect-square w-12 rounded-sm border border-stone-600 bg-stone-950/40 p-1"
      aria-label={`${name} x${reward.amount}`}
      title={name}
    >
      <img src={itemIconUrl(icon)} alt="" className="size-full object-contain" draggable={false} />
      <span className="absolute right-0.5 bottom-0.5 rounded-sm bg-stone-950/85 px-1 text-[10px] leading-4 font-medium text-amber-50 tabular-nums">
        {reward.amount}
      </span>
    </div>
  )
}

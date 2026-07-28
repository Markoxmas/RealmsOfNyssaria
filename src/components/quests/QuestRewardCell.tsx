import { ItemHoverTooltip } from '@/components/items/ItemHoverTooltip'
import { ItemTierBadge } from '@/components/items/ItemTierBadge'
import { defaultItemsById } from '@/config/default/loaders/items'
import { itemIconUrl } from '@/lib/inventory/itemIconUrl'
import { getItemRarity } from '@/lib/items/getItemRarity'
import { itemRarityBorderClassName } from '@/lib/items/itemRarityBorderClassName'
import type { QuestReward } from '@/types/quests/questReward'

type QuestRewardCellProps = {
  reward: QuestReward
}

export function QuestRewardCell({ reward }: QuestRewardCellProps) {
  const item = defaultItemsById[reward.id]
  const name = item?.name ?? reward.id
  const icon = item?.icon ?? reward.id
  const borderClassName = itemRarityBorderClassName(getItemRarity(item))

  return (
    <ItemHoverTooltip item={item} className="aspect-square w-12">
      <div
        className={`relative size-full rounded-sm border bg-stone-950/40 p-1 ${borderClassName}`}
        aria-label={`${name} x${reward.amount}`}
      >
        <img src={itemIconUrl(icon)} alt="" className="size-full object-contain" draggable={false} />
        {item?.type === 'equipment' ? <ItemTierBadge tier={item.tier} /> : null}
        <span className="absolute right-0.5 bottom-0.5 rounded-sm bg-stone-950/85 px-1 text-[10px] leading-4 font-medium text-amber-50 tabular-nums">
          {reward.amount}
        </span>
      </div>
    </ItemHoverTooltip>
  )
}

import { formatItemTierBadge } from '@/lib/items/formatItemTierBadge'

type ItemTierBadgeProps = {
  tier: number
}

/** Bottom-left tier marker (T1+). Hidden for tier 0. */
export function ItemTierBadge({ tier }: ItemTierBadgeProps) {
  if (typeof tier !== 'number' || !Number.isFinite(tier)) {
    return null
  }

  const label = formatItemTierBadge(tier)
  if (label === null) {
    return null
  }

  return (
    <span className="absolute bottom-0.5 left-0.5 rounded-sm bg-stone-950/85 px-1 text-[10px] leading-4 font-medium text-amber-50 tabular-nums">
      {label}
    </span>
  )
}

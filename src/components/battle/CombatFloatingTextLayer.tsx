import { CombatFloatingNumber } from '@/components/battle/CombatFloatingNumber'
import type { CombatFloatingTextItem } from '@/types/battle/combatFloatingText'

type CombatFloatingTextLayerProps = {
  items: CombatFloatingTextItem[]
}

export function CombatFloatingTextLayer({ items }: CombatFloatingTextLayerProps) {
  if (items.length === 0) {
    return null
  }

  return (
    <>
      {items.map((item) => (
        <CombatFloatingNumber key={item.id} item={item} />
      ))}
    </>
  )
}
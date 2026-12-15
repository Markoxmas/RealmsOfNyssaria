import type { CombatFloatingTextItem } from '@/types/battle/combatFloatingText'

type CombatFloatingNumberProps = {
  item: CombatFloatingTextItem
}

export function CombatFloatingNumber({ item }: CombatFloatingNumberProps) {
  const isHeal = item.kind === 'heal'
  const animationClass = item.isCrit ? 'combat-float-number--crit' : 'combat-float-number--normal'

  return (
    <span
      aria-hidden
      className={[
        'combat-float-number pointer-events-none absolute -top-4 z-10 -translate-x-1/2 font-semibold tabular-nums tracking-tight',
        animationClass,
        isHeal ? 'text-emerald-400' : 'text-red-400',
        item.isCrit ? 'text-2xl' : 'text-lg',
      ].join(' ')}
      style={{ left: `calc(50% + ${item.jitterPx}px)` }}
    >
      {item.value}
    </span>
  )
}
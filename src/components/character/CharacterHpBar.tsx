import { CombatFloatingTextLayer } from '@/components/battle/CombatFloatingTextLayer'
import type { CombatFloatingTextItem } from '@/types/battle/combatFloatingText'

type CharacterHpBarProps = {
  hp: number
  totalHp: number
  floatingTexts?: CombatFloatingTextItem[]
}

export function CharacterHpBar({ hp, totalHp, floatingTexts = [] }: CharacterHpBarProps) {
  const fraction = totalHp > 0 ? hp / totalHp : 0
  const percent = Math.min(100, Math.max(0, fraction * 100))
  const label = `${hp}/${totalHp}`

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="text-stone-400">HP</span>
        <span className="text-stone-200">{label}</span>
      </div>
      <div
        className="relative h-3 overflow-visible rounded-sm bg-stone-800"
        role="progressbar"
        aria-label="Hit points"
        aria-valuemin={0}
        aria-valuemax={totalHp}
        aria-valuenow={hp}
      >
        <div className="h-full overflow-hidden rounded-sm">
          <div className="h-full bg-red-700/85" style={{ width: `${percent}%` }} />
        </div>
        <CombatFloatingTextLayer items={floatingTexts} />
      </div>
    </div>
  )
}

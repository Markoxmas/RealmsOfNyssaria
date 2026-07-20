import type { MapDirection } from '@/types/mapDirection'

type MapNavArrowProps = {
  direction: MapDirection
  disabled: boolean
  onNavigate: (direction: MapDirection) => void
}

const arrowLabel: Record<MapDirection, string> = {
  up: '↑',
  down: '↓',
  left: '←',
  right: '→',
}

export function MapNavArrow({ direction, disabled, onNavigate }: MapNavArrowProps) {
  return (
    <button
      type="button"
      aria-label={`Navigate ${direction}`}
      disabled={disabled}
      onClick={() => onNavigate(direction)}
      className="flex size-10 items-center justify-center rounded-sm border border-stone-600 text-lg text-stone-200 transition-colors enabled:hover:border-amber-700/80 enabled:hover:text-amber-100 disabled:cursor-not-allowed disabled:opacity-25"
    >
      {arrowLabel[direction]}
    </button>
  )
}

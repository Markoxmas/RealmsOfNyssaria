import type { MapDirection } from '@/types/map/mapDirection'

type MapNavArrowProps = {
  direction: MapDirection
  disabled: boolean
  onNavigate: (direction: MapDirection) => void
}

const triangleClipPath: Record<MapDirection, string> = {
  up: 'polygon(50% 8%, 100% 92%, 0 92%)',
  down: 'polygon(0 8%, 100% 8%, 50% 92%)',
  left: 'polygon(8% 50%, 92% 0, 92% 100%)',
  right: 'polygon(8% 0, 92% 50%, 8% 100%)',
}

export function MapNavArrow({ direction, disabled, onNavigate }: MapNavArrowProps) {
  const isVerticalEdge = direction === 'left' || direction === 'right'

  return (
    <button
      type="button"
      aria-label={`Navigate ${direction}`}
      disabled={disabled}
      onClick={() => onNavigate(direction)}
      className="group flex h-full w-full items-center justify-center transition-colors enabled:hover:bg-amber-900/25 enabled:active:bg-amber-800/35 disabled:cursor-not-allowed disabled:opacity-20"
    >
      <span
        aria-hidden
        className="bg-stone-300/80 transition-colors group-enabled:group-hover:bg-amber-200/90 group-disabled:bg-stone-600/50"
        style={{
          clipPath: triangleClipPath[direction],
          width: isVerticalEdge ? '70%' : '42%',
          height: isVerticalEdge ? '42%' : '70%',
        }}
      />
    </button>
  )
}

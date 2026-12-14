import type { MapTravelPathSegmentPercent } from '@/lib/map/getTravelPathLineSegmentsForMapPart'

type MapTravelPathOverlayProps = {
  segments: MapTravelPathSegmentPercent[]
}

export function MapTravelPathOverlay({ segments }: MapTravelPathOverlayProps) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-[15] h-full w-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden
    >
      {segments.map((segment, index) => (
        <line
          key={`travel-segment-${index}`}
          x1={segment.x1}
          y1={segment.y1}
          x2={segment.x2}
          y2={segment.y2}
          stroke="rgb(16, 185, 129)"
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          style={{ filter: 'drop-shadow(0 0 2px rgba(0, 0, 0, 0.85))' }}
        />
      ))}
    </svg>
  )
}
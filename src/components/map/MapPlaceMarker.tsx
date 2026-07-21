type MapPlaceMarkerProps = {
  name: string
  row: number
  col: number
  tileGridSize: number
  onSelect: () => void
}

export function MapPlaceMarker({
  name,
  row,
  col,
  tileGridSize,
  onSelect,
}: MapPlaceMarkerProps) {
  const cellPercent = 100 / tileGridSize

  return (
    <div
      className="pointer-events-none absolute z-10"
      style={{
        left: `${col * cellPercent}%`,
        top: `${row * cellPercent}%`,
        width: `${cellPercent}%`,
        height: `${cellPercent}%`,
      }}
    >
      <span className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-sm bg-amber-50/90 px-1 py-0.5 text-[0.65rem] leading-none text-black sm:text-xs">
        {name}
      </span>
      <button
        type="button"
        aria-label={name}
        onClick={onSelect}
        className="pointer-events-auto absolute left-1/2 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600 shadow-[0_0_0_1.5px_rgba(255,255,255,0.85)] transition-transform hover:scale-125 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300 sm:size-3"
      />
    </div>
  )
}

type MapCharacterMarkerProps = {
  row: number
  col: number
  tileGridSize: number
}

export function MapCharacterMarker({ row, col, tileGridSize }: MapCharacterMarkerProps) {
  const cellPercent = 100 / tileGridSize

  return (
    <div
      className="pointer-events-none absolute z-20"
      style={{
        left: `${col * cellPercent}%`,
        top: `${row * cellPercent}%`,
        width: `${cellPercent}%`,
        height: `${cellPercent}%`,
      }}
    >
      <span
        className="pointer-events-none absolute left-1/2 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500 shadow-[0_0_0_1.5px_rgba(255,255,255,0.9)] sm:size-3"
        title="You are here"
      />
    </div>
  )
}
type MapPlaceMarkerProps = {
  name: string
  row: number
  col: number
  tileGridSize: number
}

export function MapPlaceMarker({ name, row, col, tileGridSize }: MapPlaceMarkerProps) {
  const cellPercent = 100 / tileGridSize

  return (
    <div
      className="pointer-events-none absolute z-10 flex items-center justify-center"
      style={{
        left: `${col * cellPercent}%`,
        top: `${row * cellPercent}%`,
        width: `${cellPercent}%`,
        height: `${cellPercent}%`,
      }}
    >
      <div className="relative flex flex-col items-center">
        <span className="pointer-events-none absolute bottom-full mb-0.5 whitespace-nowrap rounded-sm bg-amber-50/90 px-1 py-0.5 text-[0.65rem] leading-none text-black sm:text-xs">
          {name}
        </span>
        <button
          type="button"
          aria-label={name}
          className="pointer-events-auto size-2.5 rounded-full bg-red-600 shadow-[0_0_0_1.5px_rgba(255,255,255,0.85)] transition-transform hover:scale-125 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300 sm:size-3"
        />
      </div>
    </div>
  )
}

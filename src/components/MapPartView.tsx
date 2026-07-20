type MapPartViewProps = {
  name: string
  row: number
  col: number
  size: number
}

export function MapPartView({ name, row, col, size }: MapPartViewProps) {
  return (
    <div className="flex aspect-square w-full max-w-md flex-col items-center justify-center gap-3 rounded-sm border border-stone-700/80 bg-[linear-gradient(160deg,#243028_0%,#1a221c_45%,#121814_100%)] p-6 text-center shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)]">
      <p className="font-serif text-2xl text-amber-50 sm:text-3xl">{name}</p>
      <p className="text-sm text-stone-400">
        Part {row + 1},{col + 1} of {size}×{size}
      </p>
    </div>
  )
}

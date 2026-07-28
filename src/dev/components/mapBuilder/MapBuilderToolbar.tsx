type MapBuilderToolbarProps = {
  tileCount: number
  onClear: () => void
  onGetConfig: () => void
}

export function MapBuilderToolbar({
  tileCount,
  onClear,
  onGetConfig,
}: MapBuilderToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={onGetConfig}
        className="rounded border border-amber-800/70 bg-amber-950/50 px-3 py-1.5 text-sm text-amber-100 hover:border-amber-600/80 hover:bg-amber-900/50"
      >
        Get config
      </button>
      <button
        type="button"
        onClick={onClear}
        disabled={tileCount === 0}
        className="rounded border border-stone-600 bg-stone-900 px-3 py-1.5 text-sm text-stone-200 enabled:hover:border-amber-700/60 enabled:hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Clear map
      </button>
      <span className="text-xs text-stone-500">{tileCount} tile{tileCount === 1 ? '' : 's'}</span>
    </div>
  )
}

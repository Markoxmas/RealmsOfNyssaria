import { mapTerrainTypeOverlayColor } from '@/dev/lib/mapBuilder/mapTerrainTypeOverlayColor'
import type { MapTerrainType } from '@/types/map/mapTerrainType'
import { mapTerrainTypeIds } from '@/types/map/mapTerrainType'

type MapBuilderTerrainToolbarProps = {
  activeTerrainTool: MapTerrainType | null
  onTerrainToolToggle: (terrainType: MapTerrainType) => void
}

export function MapBuilderTerrainToolbar({
  activeTerrainTool,
  onTerrainToolToggle,
}: MapBuilderTerrainToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-medium uppercase tracking-wide text-stone-500">
        Terrain
      </span>
      {mapTerrainTypeIds.map((terrainType) => {
        const active = activeTerrainTool === terrainType

        return (
          <button
            key={terrainType}
            type="button"
            onClick={() => onTerrainToolToggle(terrainType)}
            className={[
              'rounded border px-2.5 py-1 text-sm capitalize transition',
              active
                ? 'border-amber-500/90 bg-amber-950/70 text-amber-50 ring-1 ring-amber-400/50'
                : 'border-stone-600/80 bg-stone-900/60 text-stone-200 hover:border-stone-500',
            ].join(' ')}
            style={{
              backgroundImage: `linear-gradient(${mapTerrainTypeOverlayColor[terrainType]}, ${mapTerrainTypeOverlayColor[terrainType]})`,
            }}
          >
            {terrainType}
          </button>
        )
      })}
      {activeTerrainTool ? (
        <span className="text-xs text-stone-500">
          Click cells to paint · drop assets to apply terrain
        </span>
      ) : null}
    </div>
  )
}
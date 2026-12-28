import { useAppDispatch } from '@/app/hooks'
import {
  tilePlaceUpdated,
  tileRemoved,
  tileRotated,
} from '@/dev/features/mapBuilder/mapBuilderSlice'
import type { MapBuilderCell } from '@/dev/types/mapBuilder/mapBuilderCell'
import type { MapTerrainType } from '@/types/map/mapTerrainType'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

type MapBuilderSelectedTilePanelProps = {
  cell: MapBuilderCell
  tile: MapTilePlacement | undefined
  terrainType: MapTerrainType | undefined
  onDeleted: () => void
}

export function MapBuilderSelectedTilePanel({
  cell,
  tile,
  terrainType,
  onDeleted,
}: MapBuilderSelectedTilePanelProps) {
  const dispatch = useAppDispatch()

  if (!tile) {
    return (
      <div className="rounded border border-stone-700/70 bg-stone-950/40 p-3 text-sm text-stone-400">
        Cell {cell.row},{cell.col} has no placed asset.
        {terrainType ? (
          <span className="mt-1 block text-stone-300">
            Terrain: <span className="capitalize">{terrainType}</span>
          </span>
        ) : (
          <span className="mt-1 block">Drop an asset or paint terrain.</span>
        )}
      </div>
    )
  }

  function handleDelete() {
    dispatch(tileRemoved({ row: cell.row, col: cell.col }))
    onDeleted()
  }

  return (
    <div className="flex flex-col gap-3 rounded border border-stone-700/70 bg-stone-950/40 p-3">
      <div>
        <h2 className="text-sm font-medium text-amber-100/90">Selected tile</h2>
        <p className="mt-1 text-xs text-stone-400">
          {tile.asset ?? '—'} at {cell.row},{cell.col}
          {tile.rotate ? ` · rotate ${tile.rotate}` : ''}
          {terrainType ? ` · terrain ${terrainType}` : ''}
        </p>
        <p className="mt-1 text-xs text-stone-500">
          Drag the icon on the map to move it. Press Delete to remove.
        </p>
      </div>

      <label className="flex flex-col gap-1 text-xs text-stone-400">
        Place name (optional)
        <input
          type="text"
          value={tile.place ?? ''}
          onChange={(event) => {
            dispatch(
              tilePlaceUpdated({
                row: cell.row,
                col: cell.col,
                place: event.target.value,
              }),
            )
          }}
          placeholder="e.g. Palm Beach"
          className="rounded border border-stone-700 bg-stone-900 px-2 py-1.5 text-sm text-stone-100 outline-none focus:border-amber-700/70"
        />
      </label>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => dispatch(tileRotated({ row: cell.row, col: cell.col }))}
          className="rounded border border-stone-600 bg-stone-900 px-3 py-1.5 text-sm text-stone-200 hover:border-amber-700/60 hover:bg-stone-800"
        >
          Rotate
        </button>
        <button
          type="button"
          onClick={handleDelete}
          className="rounded border border-red-900/70 bg-red-950/40 px-3 py-1.5 text-sm text-red-200 hover:border-red-700/70 hover:bg-red-950/70"
        >
          Delete
        </button>
      </div>
    </div>
  )
}

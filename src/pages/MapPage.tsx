import { useAppDispatch, useAppSelector } from '@/app/hooks'
import {
  defaultMapConfig,
  defaultMapGrid,
  defaultMapPartTilesById,
} from '@/config/default/map'
import { MapNavArrow } from '@/components/MapNavArrow'
import { MapPartView } from '@/components/MapPartView'
import { partEntered, selectMapCol, selectMapRow } from '@/features/map/mapSlice'
import { canNavigateMapDirection } from '@/lib/canNavigateMapDirection'
import { getAdjacentMapCoords } from '@/lib/getAdjacentMapCoords'
import { getMapPartAt } from '@/lib/getMapPartAt'
import type { MapDirection } from '@/types/mapDirection'

export function MapPage() {
  const dispatch = useAppDispatch()
  const row = useAppSelector(selectMapRow)
  const col = useAppSelector(selectMapCol)
  const part = getMapPartAt(defaultMapGrid, row, col)
  const tiles = part ? (defaultMapPartTilesById[part.id] ?? []) : []

  function handleNavigate(direction: MapDirection) {
    if (!canNavigateMapDirection(defaultMapGrid, row, col, direction)) {
      return
    }

    const next = getAdjacentMapCoords(row, col, direction)
    dispatch(partEntered(next))
  }

  return (
    <section className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Map</h1>
      </div>

      <div className="mx-auto flex w-full max-w-md flex-col items-center gap-3">
        <MapNavArrow
          direction="up"
          disabled={!canNavigateMapDirection(defaultMapGrid, row, col, 'up')}
          onNavigate={handleNavigate}
        />

        <div className="flex w-full items-center gap-3">
          <MapNavArrow
            direction="left"
            disabled={!canNavigateMapDirection(defaultMapGrid, row, col, 'left')}
            onNavigate={handleNavigate}
          />

          {part ? (
            <MapPartView
              name={part.name}
              row={part.row}
              col={part.col}
              size={defaultMapConfig.size}
              tileGridSize={defaultMapConfig.tileGridSize}
              backgroundAsset={defaultMapConfig.backgroundAsset}
              tiles={tiles}
            />
          ) : (
            <div className="flex aspect-square w-full items-center justify-center rounded-sm border border-dashed border-stone-700 text-sm text-stone-500">
              Empty map cell
            </div>
          )}

          <MapNavArrow
            direction="right"
            disabled={!canNavigateMapDirection(defaultMapGrid, row, col, 'right')}
            onNavigate={handleNavigate}
          />
        </div>

        <MapNavArrow
          direction="down"
          disabled={!canNavigateMapDirection(defaultMapGrid, row, col, 'down')}
          onNavigate={handleNavigate}
        />
      </div>
    </section>
  )
}

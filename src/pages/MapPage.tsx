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
    <section className="flex min-h-0 flex-1 flex-col gap-3">
      <div className="shrink-0 text-center">
        {part ? (
          <>
            <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">{part.name}</h1>
            <p className="mt-1 text-sm text-stone-400">
              Part {part.row + 1},{part.col + 1} of {defaultMapConfig.size}×
              {defaultMapConfig.size}
            </p>
          </>
        ) : null}
      </div>

      <div className="@container flex min-h-0 flex-1 items-center justify-center [container-type:size]">
        <div className="grid size-[min(100cqw,100cqh)] grid-cols-[3.25rem_minmax(0,1fr)_3.25rem] grid-rows-[3.25rem_minmax(0,1fr)_3.25rem] sm:grid-cols-[3.75rem_minmax(0,1fr)_3.75rem] sm:grid-rows-[3.75rem_minmax(0,1fr)_3.75rem]">
          <div />
          <MapNavArrow
            direction="up"
            disabled={!canNavigateMapDirection(defaultMapGrid, row, col, 'up')}
            onNavigate={handleNavigate}
          />
          <div />

          <MapNavArrow
            direction="left"
            disabled={!canNavigateMapDirection(defaultMapGrid, row, col, 'left')}
            onNavigate={handleNavigate}
          />

          <div className="min-h-0 min-w-0">
            {part ? (
              <MapPartView
                tileGridSize={defaultMapConfig.tileGridSize}
                backgroundAsset={defaultMapConfig.backgroundAsset}
                tiles={tiles}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-sm border border-dashed border-stone-700 text-sm text-stone-500">
                Empty map cell
              </div>
            )}
          </div>

          <MapNavArrow
            direction="right"
            disabled={!canNavigateMapDirection(defaultMapGrid, row, col, 'right')}
            onNavigate={handleNavigate}
          />

          <div />
          <MapNavArrow
            direction="down"
            disabled={!canNavigateMapDirection(defaultMapGrid, row, col, 'down')}
            onNavigate={handleNavigate}
          />
          <div />
        </div>
      </div>
    </section>
  )
}

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import {
  defaultMapConfig,
  defaultMapGrid,
  defaultMapPartTilesById,
} from '@/config/default/loaders/map'
import { MapNavArrow } from '@/components/map/MapNavArrow'
import { MapPartView } from '@/components/map/MapPartView'
import { selectCharacterMapLocation } from '@/features/character/characterSlice'
import { flushTaskProgressToNow } from '@/features/tasks/flushTaskProgressToNow'
import { selectTasks } from '@/features/tasks/tasksSlice'
import { partEntered, selectMapCol, selectMapRow } from '@/features/map/mapSlice'
import { useAnimationFrameNow } from '@/hooks/useAnimationFrameNow'
import { getLiveCharacterMapLocation } from '@/lib/character/getLiveCharacterMapLocation'
import { getTravelPathLineSegmentsForMapPart } from '@/lib/map/getTravelPathLineSegmentsForMapPart'
import { canNavigateMapDirection } from '@/lib/map/canNavigateMapDirection'
import { getAdjacentMapCoords } from '@/lib/map/getAdjacentMapCoords'
import { getMapPartAt } from '@/lib/map/getMapPartAt'
import type { MapDirection } from '@/types/map/mapDirection'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

const mapToolbarButtonClass =
  'rounded-sm border border-amber-700/60 bg-amber-900/40 px-4 py-2 text-sm text-amber-50 transition-colors hover:bg-amber-800/50 aria-pressed:border-emerald-600/70 aria-pressed:bg-emerald-950/50 aria-pressed:text-emerald-50'

export function MapPage() {
  const [showTerrainOverlay, setShowTerrainOverlay] = useState(false)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const nowMs = useAnimationFrameNow()
  const row = useAppSelector(selectMapRow)
  const col = useAppSelector(selectMapCol)
  const tasks = useAppSelector(selectTasks)
  const characterMapLocation = useAppSelector(selectCharacterMapLocation)
  const liveMapLocation = getLiveCharacterMapLocation(characterMapLocation, tasks, nowMs)
  const part = getMapPartAt(defaultMapGrid, row, col)
  const characterTileOnPart =
    part && liveMapLocation.partId === part.id
      ? { row: liveMapLocation.row, col: liveMapLocation.col }
      : undefined
  const travelPathOnPart = part
    ? getTravelPathLineSegmentsForMapPart(tasks, nowMs, part.id)
    : undefined

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      dispatch(flushTaskProgressToNow(Date.now()))
    }, 1000)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [dispatch])
  const tiles = part ? (defaultMapPartTilesById[part.id] ?? []) : []

  function handleNavigate(direction: MapDirection) {
    if (!canNavigateMapDirection(defaultMapGrid, row, col, direction)) {
      return
    }

    const next = getAdjacentMapCoords(row, col, direction)
    dispatch(partEntered(next))
  }

  function handlePlaceSelect(tile: MapTilePlacement) {
    if (!part) {
      return
    }

    navigate(`/map/${part.id}/place/${tile.row}/${tile.col}`)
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
            <button
              type="button"
              className={`mt-3 ${mapToolbarButtonClass}`}
              aria-pressed={showTerrainOverlay}
              onClick={() => setShowTerrainOverlay((active) => !active)}
            >
              {showTerrainOverlay ? 'Hide terrain' : 'Show terrain'}
            </button>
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
                characterTile={characterTileOnPart}
                travelPathSegments={travelPathOnPart}
                showTerrainOverlay={showTerrainOverlay}
                onPlaceSelect={handlePlaceSelect}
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

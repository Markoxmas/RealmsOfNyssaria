import type { DragEvent } from 'react'
import {
  MAP_BUILDER_ASSET_MIME,
  MAP_BUILDER_MOVE_MIME,
} from '@/dev/lib/mapBuilder/mapBuilderDragMime'
import { mapTerrainTypeOverlayColor } from '@/dev/lib/mapBuilder/mapTerrainTypeOverlayColor'
import { getMapAssetUrl } from '@/lib/map/getMapAssetUrl'
import type { MapTerrainType } from '@/types/map/mapTerrainType'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

type MapBuilderCellProps = {
  row: number
  col: number
  tile: MapTilePlacement | undefined
  terrainType: MapTerrainType | undefined
  activeTerrainTool: MapTerrainType | null
  selected: boolean
  onSelect: () => void
  onPaintTerrain: () => void
  onPlaceAsset: (asset: string) => void
  onMoveTile: (fromRow: number, fromCol: number) => void
}

export function MapBuilderCell({
  row,
  col,
  tile,
  terrainType,
  activeTerrainTool,
  selected,
  onSelect,
  onPaintTerrain,
  onPlaceAsset,
  onMoveTile,
}: MapBuilderCellProps) {
  function handleDragStart(event: DragEvent<HTMLButtonElement>) {
    if (!tile?.asset) {
      event.preventDefault()
      return
    }

    event.dataTransfer.setData(
      MAP_BUILDER_MOVE_MIME,
      JSON.stringify({ row, col }),
    )
    event.dataTransfer.setData('text/plain', tile.asset)
    event.dataTransfer.effectAllowed = 'move'
  }

  function handleDragOver(event: DragEvent<HTMLButtonElement>) {
    event.preventDefault()
    const types = Array.from(event.dataTransfer.types)
    event.dataTransfer.dropEffect = types.includes(MAP_BUILDER_MOVE_MIME)
      ? 'move'
      : 'copy'
  }

  function handleDrop(event: DragEvent<HTMLButtonElement>) {
    event.preventDefault()

    const movePayload = event.dataTransfer.getData(MAP_BUILDER_MOVE_MIME)

    if (movePayload) {
      try {
        const from = JSON.parse(movePayload) as { row: number; col: number }

        if (
          typeof from.row === 'number' &&
          typeof from.col === 'number' &&
          (from.row !== row || from.col !== col)
        ) {
          onMoveTile(from.row, from.col)
        }
      } catch {
        return
      }

      return
    }

    const asset =
      event.dataTransfer.getData(MAP_BUILDER_ASSET_MIME) ||
      event.dataTransfer.getData('text/plain')

    if (!asset) {
      return
    }

    onPlaceAsset(asset)
  }

  const rotationDegrees = (tile?.rotate ?? 0) * 90
  const terrainOverlayColor =
    terrainType !== undefined
      ? mapTerrainTypeOverlayColor[terrainType]
      : undefined

  return (
    <button
      type="button"
      draggable={Boolean(tile)}
      aria-label={
        tile?.asset
          ? `Cell ${row},${col}: ${tile.asset}`
          : terrainType
            ? `Cell ${row},${col}: ${terrainType}`
            : `Empty cell ${row},${col}`
      }
      onClick={() => {
        if (activeTerrainTool) {
          onPaintTerrain()
        }
        onSelect()
      }}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className={[
        'relative overflow-hidden border border-stone-600/35 bg-transparent transition',
        selected ? 'ring-2 ring-amber-400/80 ring-inset' : 'hover:bg-amber-950/20',
        tile?.asset ? 'cursor-grab active:cursor-grabbing' : '',
        activeTerrainTool ? 'cursor-crosshair' : '',
      ].join(' ')}
    >
      {terrainOverlayColor ? (
        <span
          className="pointer-events-none absolute inset-0"
          style={{ backgroundColor: terrainOverlayColor }}
        />
      ) : null}
      {tile?.asset ? (
        <img
          src={getMapAssetUrl(tile.asset)}
          alt=""
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-contain"
          style={{
            transform: rotationDegrees ? `rotate(${rotationDegrees}deg)` : undefined,
          }}
        />
      ) : null}
      {tile?.place ? (
        <span className="pointer-events-none absolute bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-red-500 shadow" />
      ) : null}
    </button>
  )
}

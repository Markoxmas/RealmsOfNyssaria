import { MapBuilderCell } from '@/dev/components/mapBuilder/MapBuilderCell'
import { getMapBuilderCellKey } from '@/dev/lib/mapBuilder/getMapBuilderCellKey'
import { getTileAtCell } from '@/dev/lib/mapBuilder/getTileAtCell'
import type { MapBuilderCell as MapBuilderCellCoord } from '@/dev/types/mapBuilder/mapBuilderCell'
import { getMapAssetUrl } from '@/lib/map/getMapAssetUrl'
import type { MapTerrainType } from '@/types/map/mapTerrainType'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

type MapBuilderCanvasProps = {
  tileGridSize: number
  backgroundAsset: string
  tiles: MapTilePlacement[]
  terrainsByCellKey: Record<string, MapTerrainType>
  activeTerrainTool: MapTerrainType | null
  selectedCell: MapBuilderCellCoord | null
  onSelectCell: (cell: MapBuilderCellCoord | null) => void
  onPaintTerrain: (row: number, col: number) => void
  onPlaceAsset: (asset: string, row: number, col: number) => void
  onMoveTile: (
    fromRow: number,
    fromCol: number,
    toRow: number,
    toCol: number,
  ) => void
}

export function MapBuilderCanvas({
  tileGridSize,
  backgroundAsset,
  tiles,
  terrainsByCellKey,
  activeTerrainTool,
  selectedCell,
  onSelectCell,
  onPaintTerrain,
  onPlaceAsset,
  onMoveTile,
}: MapBuilderCanvasProps) {
  const cells = Array.from({ length: tileGridSize * tileGridSize }, (_, index) => {
    const row = Math.floor(index / tileGridSize)
    const col = index % tileGridSize
    return { row, col }
  })

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[min(100%,70vh)] overflow-hidden rounded-sm border border-stone-700/80 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)]">
      <img
        src={getMapAssetUrl(backgroundAsset)}
        alt=""
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div
        className="absolute inset-0 grid"
        style={{
          gridTemplateColumns: `repeat(${tileGridSize}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${tileGridSize}, minmax(0, 1fr))`,
        }}
      >
        {cells.map(({ row, col }) => {
          const tile = getTileAtCell(tiles, row, col)
          const selected =
            selectedCell !== null &&
            selectedCell.row === row &&
            selectedCell.col === col

          const terrainType = terrainsByCellKey[getMapBuilderCellKey(row, col)]

          return (
            <MapBuilderCell
              key={`${row}-${col}`}
              row={row}
              col={col}
              tile={tile}
              terrainType={terrainType}
              activeTerrainTool={activeTerrainTool}
              selected={selected}
              onSelect={() => {
                if (selected) {
                  onSelectCell(null)
                  return
                }

                onSelectCell({ row, col })
              }}
              onPaintTerrain={() => onPaintTerrain(row, col)}
              onPlaceAsset={(asset) => {
                onPlaceAsset(asset, row, col)
                onSelectCell({ row, col })
              }}
              onMoveTile={(fromRow, fromCol) => {
                onMoveTile(fromRow, fromCol, row, col)
                onSelectCell({ row, col })
              }}
            />
          )
        })}
      </div>
    </div>
  )
}

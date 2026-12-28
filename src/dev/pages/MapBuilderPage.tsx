import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { defaultMapConfig } from '@/config/default/loaders/map'
import { MapBuilderAssetPalette } from '@/dev/components/mapBuilder/MapBuilderAssetPalette'
import { MapBuilderCanvas } from '@/dev/components/mapBuilder/MapBuilderCanvas'
import { MapBuilderConfigPanel } from '@/dev/components/mapBuilder/MapBuilderConfigPanel'
import { MapBuilderSelectedTilePanel } from '@/dev/components/mapBuilder/MapBuilderSelectedTilePanel'
import { MapBuilderTerrainToolbar } from '@/dev/components/mapBuilder/MapBuilderTerrainToolbar'
import { MapBuilderToolbar } from '@/dev/components/mapBuilder/MapBuilderToolbar'
import {
  cellTerrainPainted,
  selectMapBuilderActiveTerrainTool,
  selectMapBuilderTerrainsByCellKey,
  selectMapBuilderTiles,
  terrainToolToggled,
  tileMoved,
  tilePlaced,
  tileRemoved,
  tilesCleared,
} from '@/dev/features/mapBuilder/mapBuilderSlice'
import { buildMapPartTilesYamlFromBuilder } from '@/dev/lib/mapBuilder/buildMapPartTilesYamlFromBuilder'
import { getMapBuilderCellKey } from '@/dev/lib/mapBuilder/getMapBuilderCellKey'
import { getTileAtCell } from '@/dev/lib/mapBuilder/getTileAtCell'
import type { MapBuilderCell } from '@/dev/types/mapBuilder/mapBuilderCell'

export function MapBuilderPage() {
  const dispatch = useAppDispatch()
  const tiles = useAppSelector(selectMapBuilderTiles)
  const terrainsByCellKey = useAppSelector(selectMapBuilderTerrainsByCellKey)
  const activeTerrainTool = useAppSelector(selectMapBuilderActiveTerrainTool)

  function paintTerrainAt(row: number, col: number) {
    if (activeTerrainTool === null) {
      return
    }

    dispatch(
      cellTerrainPainted({
        row,
        col,
        terrainType: activeTerrainTool,
      }),
    )
  }

  function placeAssetAt(asset: string, row: number, col: number) {
    dispatch(tilePlaced({ asset, row, col }))
    paintTerrainAt(row, col)
  }
  const [selectedCell, setSelectedCell] = useState<MapBuilderCell | null>(null)
  const [yamlText, setYamlText] = useState<string | null>(null)

  const selectedTile =
    selectedCell === null
      ? undefined
      : getTileAtCell(tiles, selectedCell.row, selectedCell.col)

  const selectedTerrainType =
    selectedCell === null
      ? undefined
      : terrainsByCellKey[getMapBuilderCellKey(selectedCell.row, selectedCell.col)]

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (selectedCell === null || !selectedTile) {
        return
      }

      const target = event.target
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement
      ) {
        return
      }

      if (event.key !== 'Delete' && event.key !== 'Backspace') {
        return
      }

      event.preventDefault()
      dispatch(tileRemoved({ row: selectedCell.row, col: selectedCell.col }))
      setSelectedCell(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [dispatch, selectedCell, selectedTile])

  return (
    <section className="flex min-h-0 flex-1 flex-col gap-4">
      <div className="shrink-0">
        <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Map Builder</h1>
        <p className="mt-1 text-sm text-stone-400">
          Dev tool · {defaultMapConfig.tileGridSize}×{defaultMapConfig.tileGridSize} grid ·
          background <span className="text-stone-300">{defaultMapConfig.backgroundAsset}</span>
        </p>
      </div>

      <MapBuilderToolbar
        tileCount={tiles.length}
        onClear={() => {
          dispatch(tilesCleared())
          setSelectedCell(null)
          setYamlText(null)
        }}
        onGetConfig={() => {
          setYamlText(buildMapPartTilesYamlFromBuilder(tiles, terrainsByCellKey))
        }}
      />

      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[16rem_minmax(0,1fr)_18rem] xl:grid-cols-[18rem_minmax(0,1fr)_20rem]">
        <div className="min-h-64 lg:min-h-0 lg:h-full">
          <MapBuilderAssetPalette />
        </div>

        <div className="flex min-h-0 flex-col gap-3">
          <MapBuilderTerrainToolbar
            activeTerrainTool={activeTerrainTool}
            onTerrainToolToggle={(terrainType) => {
              dispatch(terrainToolToggled(terrainType))
            }}
          />
          <MapBuilderCanvas
            tileGridSize={defaultMapConfig.tileGridSize}
            backgroundAsset={defaultMapConfig.backgroundAsset}
            tiles={tiles}
            terrainsByCellKey={terrainsByCellKey}
            activeTerrainTool={activeTerrainTool}
            selectedCell={selectedCell}
            onSelectCell={setSelectedCell}
            onPaintTerrain={paintTerrainAt}
            onPlaceAsset={placeAssetAt}
            onMoveTile={(fromRow, fromCol, toRow, toCol) => {
              dispatch(tileMoved({ fromRow, fromCol, toRow, toCol }))
            }}
          />
        </div>

        <div className="flex min-h-0 flex-col gap-3">
          {selectedCell ? (
            <MapBuilderSelectedTilePanel
              cell={selectedCell}
              tile={selectedTile}
              terrainType={selectedTerrainType}
              onDeleted={() => setSelectedCell(null)}
            />
          ) : (
            <div className="rounded border border-stone-700/70 bg-stone-950/40 p-3 text-sm text-stone-400">
              Select a cell, paint terrain, or drop an asset to edit rotate / place /
              delete. Drag placed icons to move them.
            </div>
          )}

          {yamlText !== null ? (
            <MapBuilderConfigPanel yamlText={yamlText} onClose={() => setYamlText(null)} />
          ) : null}
        </div>
      </div>
    </section>
  )
}

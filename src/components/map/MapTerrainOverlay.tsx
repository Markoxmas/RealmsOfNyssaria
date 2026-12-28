import { mapTerrainTypeOverlayColor } from '@/lib/map/mapTerrainTypeOverlayColor'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

type MapTerrainOverlayProps = {
  tiles: MapTilePlacement[]
  tileGridSize: number
}

export function MapTerrainOverlay({ tiles, tileGridSize }: MapTerrainOverlayProps) {
  const cellPercent = 100 / tileGridSize

  return (
    <>
      {tiles.map((tile) => {
        if (!tile.terrainType) {
          return null
        }

        return (
          <span
            key={`terrain-${tile.row}-${tile.col}`}
            className="pointer-events-none absolute"
            style={{
              left: `${tile.col * cellPercent}%`,
              top: `${tile.row * cellPercent}%`,
              width: `${cellPercent}%`,
              height: `${cellPercent}%`,
              backgroundColor: mapTerrainTypeOverlayColor[tile.terrainType],
            }}
            aria-hidden
          />
        )
      })}
    </>
  )
}
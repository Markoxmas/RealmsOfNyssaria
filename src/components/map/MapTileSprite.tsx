import { getMapAssetUrl } from '@/lib/map/getMapAssetUrl'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

type MapTileSpriteProps = {
  tile: MapTilePlacement
  tileGridSize: number
}

export function MapTileSprite({ tile, tileGridSize }: MapTileSpriteProps) {
  const cellPercent = 100 / tileGridSize
  const rotationDegrees = (tile.rotate ?? 0) * 90

  if (!tile.asset) {
    return null
  }

  return (
    <img
      src={getMapAssetUrl(tile.asset)}
      alt=""
      draggable={false}
      className="pointer-events-none absolute object-contain"
      style={{
        left: `${tile.col * cellPercent}%`,
        top: `${tile.row * cellPercent}%`,
        width: `${cellPercent}%`,
        height: `${cellPercent}%`,
        transform: rotationDegrees ? `rotate(${rotationDegrees}deg)` : undefined,
      }}
    />
  )
}

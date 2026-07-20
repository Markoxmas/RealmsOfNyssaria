import { getMapAssetUrl } from '@/lib/getMapAssetUrl'
import type { MapTilePlacement } from '@/types/mapTilePlacement'

type MapTileSpriteProps = {
  tile: MapTilePlacement
  tileGridSize: number
}

export function MapTileSprite({ tile, tileGridSize }: MapTileSpriteProps) {
  const cellPercent = 100 / tileGridSize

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
      }}
    />
  )
}

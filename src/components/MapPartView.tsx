import { MapTileSprite } from '@/components/MapTileSprite'
import { getMapAssetUrl } from '@/lib/getMapAssetUrl'
import type { MapTilePlacement } from '@/types/mapTilePlacement'

type MapPartViewProps = {
  name: string
  row: number
  col: number
  size: number
  tileGridSize: number
  backgroundAsset: string
  tiles: MapTilePlacement[]
}

export function MapPartView({
  name,
  row,
  col,
  size,
  tileGridSize,
  backgroundAsset,
  tiles,
}: MapPartViewProps) {
  return (
    <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-sm border border-stone-700/80 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)]">
      <img
        src={getMapAssetUrl(backgroundAsset)}
        alt=""
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {tiles.map((tile) => (
        <MapTileSprite
          key={`${tile.asset}-${tile.row}-${tile.col}`}
          tile={tile}
          tileGridSize={tileGridSize}
        />
      ))}

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/70 to-transparent px-3 pb-3 pt-8 text-center">
        <p className="font-serif text-lg text-amber-50 sm:text-xl">{name}</p>
        <p className="text-xs text-stone-300">
          Part {row + 1},{col + 1} of {size}×{size}
        </p>
      </div>
    </div>
  )
}

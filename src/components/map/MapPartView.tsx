import { MapCharacterMarker } from '@/components/map/MapCharacterMarker'
import { MapTerrainOverlay } from '@/components/map/MapTerrainOverlay'
import { MapTravelPathOverlay } from '@/components/map/MapTravelPathOverlay'
import type { MapTravelPathSegmentPercent } from '@/lib/map/getTravelPathLineSegmentsForMapPart'
import { MapPlaceMarker } from '@/components/map/MapPlaceMarker'
import { MapTileSprite } from '@/components/map/MapTileSprite'
import { getMapAssetUrl } from '@/lib/map/getMapAssetUrl'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

type MapPartViewProps = {
  tileGridSize: number
  backgroundAsset: string
  tiles: MapTilePlacement[]
  characterTile?: { row: number; col: number }
  travelPathSegments?: MapTravelPathSegmentPercent[]
  showTerrainOverlay?: boolean
  onPlaceSelect: (tile: MapTilePlacement) => void
}

export function MapPartView({
  tileGridSize,
  backgroundAsset,
  tiles,
  characterTile,
  travelPathSegments,
  showTerrainOverlay = false,
  onPlaceSelect,
}: MapPartViewProps) {
  return (
    <div className="relative h-full w-full overflow-visible rounded-sm border border-stone-700/80 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)]">
      <div className="absolute inset-0 overflow-hidden rounded-sm">
        <img
          src={getMapAssetUrl(backgroundAsset)}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {showTerrainOverlay ? (
          <MapTerrainOverlay tiles={tiles} tileGridSize={tileGridSize} />
        ) : null}

        {tiles.map((tile) =>
          tile.asset ? (
            <MapTileSprite
              key={`${tile.asset}-${tile.row}-${tile.col}`}
              tile={tile}
              tileGridSize={tileGridSize}
            />
          ) : null,
        )}
      </div>

      {travelPathSegments && travelPathSegments.length > 0 ? (
        <MapTravelPathOverlay segments={travelPathSegments} />
      ) : null}

      {characterTile ? (
        <MapCharacterMarker
          row={characterTile.row}
          col={characterTile.col}
          tileGridSize={tileGridSize}
        />
      ) : null}

      {tiles.map((tile) =>
        tile.place ? (
          <MapPlaceMarker
            key={`place-${tile.row}-${tile.col}-${tile.place}`}
            name={tile.place}
            row={tile.row}
            col={tile.col}
            tileGridSize={tileGridSize}
            onSelect={() => onPlaceSelect(tile)}
          />
        ) : null,
      )}
    </div>
  )
}

import type { MapTerrainType } from '@/types/map/mapTerrainType'
import type { MapTileRotate } from '@/types/map/mapTileRotate'

export type MapTilePlacement = {
  asset?: string
  row: number
  col: number
  /** Optional travel location shown as a red marker on this tile. */
  place?: string
  /** Optional quarter-turns clockwise: 1 = 90°, 2 = 180°, 3 = 270°. */
  rotate?: MapTileRotate
  /** Optional item ids available at this place. */
  items?: string[]
  /** Optional monster ids that can be fought at this place. */
  monsterBattle?: string[]
  /** Optional dungeon ids available at this place. */
  dungeons?: string[]
  /** Optional boss monster id available at this place. */
  boss?: string
  /** Optional shop id from shops.yaml available at this place. */
  shop?: string
  /** Optional traversal terrain for this grid cell (authoring; travel rules TBD). */
  terrainType?: MapTerrainType
}

import type { MapTileRotate } from '@/types/map/mapTileRotate'

export type MapTilePlacement = {
  asset: string
  row: number
  col: number
  /** Optional travel location shown as a red marker on this tile. */
  place?: string
  /** Optional quarter-turns clockwise: 1 = 90°, 2 = 180°, 3 = 270°. */
  rotate?: MapTileRotate
  /** Optional collectable item ids available at this place. */
  collectables?: string[]
  /** Optional monster ids that can be fought at this place. */
  monsterBattle?: string[]
}

import type { CharacterMapLocation } from '@/types/character/characterMapLocation'

/** Timed movement between map tiles before an activity at another location. */
export type TravelTask = {
  kind: 'travel'
  id: string
  destinationPlaceName: string
  fromPartId: string
  fromRow: number
  fromCol: number
  toPartId: string
  toRow: number
  toCol: number
  /** Path tile count used for duration (A* route length minus start). */
  distanceSquares: number
  /** Travel speed used when this leg was scheduled. */
  travelSpeed: number
  startedAt: number
  endsAt: number
  /** Whether arrival has updated the character map position. */
  grantedArrival: boolean
  /** Shortest-time route including start and destination. */
  path?: CharacterMapLocation[]
  /** Owned mounts snapshotted when the leg was scheduled. */
  ownedMountIds?: string[]
}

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
  /** Manhattan tile distance used for duration. */
  distanceSquares: number
  /** Travel speed (squares/hour) used when this leg was scheduled. */
  travelSpeed: number
  startedAt: number
  endsAt: number
  /** Whether arrival has updated the character map position. */
  grantedArrival: boolean
}
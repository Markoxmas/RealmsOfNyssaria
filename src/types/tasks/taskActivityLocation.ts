/** Map tile where a queued activity runs (gather, fight, etc.). */
export type TaskActivityLocation = {
  partId: string
  row: number
  col: number
  placeName: string
}
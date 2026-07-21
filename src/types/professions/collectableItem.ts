export type CollectableItem = {
  id: string
  name: string
  /** Time to gather one item, in milliseconds. */
  duration: number
  /** Profession id from professions.yaml. */
  professionId: string
}

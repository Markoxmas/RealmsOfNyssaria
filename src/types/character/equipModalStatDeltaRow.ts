export type EquipModalStatDeltaDirection = 'up' | 'down' | 'none'

export type EquipModalStatDeltaRow = {
  label: string
  afterDisplay: string
  deltaDisplay: string
  deltaDirection: EquipModalStatDeltaDirection
}
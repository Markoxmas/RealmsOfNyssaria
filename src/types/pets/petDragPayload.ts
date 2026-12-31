export type PetDragPayload =
  | {
      source: 'roster'
      petId: string
    }
  | {
      source: 'loadout'
      petId: string
      slotIndex: number
    }

export const petDragPayloadMimeType = 'application/x-realms-pet-drag'
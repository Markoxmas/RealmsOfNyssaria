export type SkillDragPayload =
  | {
      source: 'catalog'
      skillId: string
    }
  | {
      source: 'loadout'
      skillId: string
      slotIndex: number
    }

export const skillDragPayloadMimeType = 'application/x-realms-skill-drag'
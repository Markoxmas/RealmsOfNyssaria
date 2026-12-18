import type { SkillDragPayload } from '@/types/skills/skillDragPayload'
import { isSkillLoadoutSlotIndex } from '@/types/skills/skillLoadout'

export function parseSkillDragPayload(value: string): SkillDragPayload | null {
  if (!value) {
    return null
  }

  try {
    const parsed = JSON.parse(value) as SkillDragPayload
    if (parsed.source === 'catalog') {
      if (typeof parsed.skillId !== 'string' || parsed.skillId.length === 0) {
        return null
      }
      return parsed
    }

    if (
      parsed.source === 'loadout' &&
      typeof parsed.skillId === 'string' &&
      parsed.skillId.length > 0 &&
      isSkillLoadoutSlotIndex(parsed.slotIndex)
    ) {
      return parsed
    }
  } catch {
    return null
  }

  return null
}

export function serializeSkillDragPayload(payload: SkillDragPayload): string {
  return JSON.stringify(payload)
}
import { createEmptySkillLoadout } from '@/lib/skills/createEmptySkillLoadout'
import { firstEmptySkillLoadoutSlotIndex } from '@/lib/skills/firstEmptySkillLoadoutSlotIndex'
import { skillLoadoutSlotCount } from '@/lib/skills/skillLoadoutSlotCount'
import type { SkillDragPayload } from '@/types/skills/skillDragPayload'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import { isSkillLoadoutSlotIndex } from '@/types/skills/skillLoadout'

export type SkillLoadoutDropTarget =
  | { kind: 'slot'; slotIndex: number }
  | { kind: 'bar' }

function cloneLoadout(loadout: SkillLoadout): SkillLoadout {
  return [...loadout] as SkillLoadout
}

function clearSkillFromLoadout(loadout: SkillLoadout, skillId: string): SkillLoadout {
  const next = cloneLoadout(loadout)
  for (let index = 0; index < skillLoadoutSlotCount; index += 1) {
    if (next[index] === skillId) {
      next[index] = null
    }
  }
  return next
}

function assignAtSlot(loadout: SkillLoadout, skillId: string, slotIndex: number): SkillLoadout {
  if (!isSkillLoadoutSlotIndex(slotIndex)) {
    return loadout
  }

  const cleared = clearSkillFromLoadout(loadout, skillId)
  const next = cloneLoadout(cleared)
  next[slotIndex] = skillId
  return next
}

function swapSlots(loadout: SkillLoadout, fromIndex: number, toIndex: number): SkillLoadout {
  if (!isSkillLoadoutSlotIndex(fromIndex) || !isSkillLoadoutSlotIndex(toIndex) || fromIndex === toIndex) {
    return loadout
  }

  const next = cloneLoadout(loadout)
  const fromSkill = next[fromIndex]
  const toSkill = next[toIndex]
  next[fromIndex] = toSkill
  next[toIndex] = fromSkill
  return next
}

function moveLoadoutSkillToSlot(loadout: SkillLoadout, fromIndex: number, toIndex: number): SkillLoadout {
  if (!isSkillLoadoutSlotIndex(fromIndex) || !isSkillLoadoutSlotIndex(toIndex) || fromIndex === toIndex) {
    return loadout
  }

  const skillId = loadout[fromIndex]
  if (skillId === null) {
    return loadout
  }

  const cleared = clearSkillFromLoadout(loadout, skillId)
  const next = cloneLoadout(cleared)
  next[toIndex] = skillId
  return next
}

function placeLoadoutSkill(loadout: SkillLoadout, fromIndex: number, target: SkillLoadoutDropTarget): SkillLoadout {
  if (!isSkillLoadoutSlotIndex(fromIndex)) {
    return loadout
  }

  if (target.kind === 'bar') {
    const firstEmpty = firstEmptySkillLoadoutSlotIndex(loadout)
    if (firstEmpty === null || loadout[fromIndex] === null) {
      return loadout
    }
    return moveLoadoutSkillToSlot(loadout, fromIndex, firstEmpty)
  }

  const toIndex = target.slotIndex
  if (!isSkillLoadoutSlotIndex(toIndex)) {
    return loadout
  }

  if (loadout[toIndex] === null) {
    return moveLoadoutSkillToSlot(loadout, fromIndex, toIndex)
  }

  return swapSlots(loadout, fromIndex, toIndex)
}

export function applySkillLoadoutDrop(
  loadout: SkillLoadout,
  drag: SkillDragPayload,
  target: SkillLoadoutDropTarget,
): SkillLoadout {
  const base = loadout ?? createEmptySkillLoadout()

  if (drag.source === 'catalog') {
    if (target.kind === 'bar') {
      const firstEmpty = firstEmptySkillLoadoutSlotIndex(base)
      if (firstEmpty === null) {
        return base
      }
      return assignAtSlot(base, drag.skillId, firstEmpty)
    }
    return assignAtSlot(base, drag.skillId, target.slotIndex)
  }

  return placeLoadoutSkill(base, drag.slotIndex, target)
}
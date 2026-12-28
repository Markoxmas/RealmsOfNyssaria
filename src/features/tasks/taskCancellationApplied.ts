import { createAction } from '@reduxjs/toolkit'
import type { Character } from '@/types/character/character'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { ConsumableLoadout } from '@/types/skills/consumableLoadout'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import type { TaskItem } from '@/types/tasks/taskItem'

export const taskCancellationApplied = createAction<{
  items: TaskItem[]
  cancelledAt: number
  character: Character
  skillLoadout: SkillLoadout
  consumableLoadout: ConsumableLoadout
  autoUseHpThresholdPercent: number
  autoUseResourceThresholdPercent: number
  inventorySlots: InventorySlot[]
  rescheduleFromIndex: number
}>('tasks/taskCancellationApplied')
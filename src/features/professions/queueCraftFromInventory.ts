import type { AppThunk } from '@/app/store'
import { defaultCraftsById } from '@/config/default/loaders/crafting'
import { defaultItemsById } from '@/config/default/loaders/items'
import { craftQueued } from '@/features/tasks/tasksSlice'
import { getMaxCraftAmount } from '@/lib/professions/getMaxCraftAmount'

type QueueCraftFromInventoryArgs = {
  professionId: string
  professionName: string
  craftId: string
  amount: number
  professionLevel: number
}

/** Queues a craft task. Materials are consumed in real time as crafts complete. */
export function queueCraftFromInventory(
  args: QueueCraftFromInventoryArgs,
): AppThunk<boolean> {
  return (dispatch, getState) => {
    const craft = defaultCraftsById[args.craftId]
    if (!craft || args.amount <= 0 || args.professionLevel < craft.level) {
      return false
    }

    const slots = getState().inventory.slots
    const maxAmount = getMaxCraftAmount(slots, craft.materials)
    if (args.amount > maxAmount) {
      return false
    }

    const primaryOutput = craft.output[0]
    const craftName = primaryOutput
      ? (defaultItemsById[primaryOutput.id]?.name ?? primaryOutput.id)
      : craft.id

    dispatch(
      craftQueued({
        professionId: args.professionId,
        professionName: args.professionName,
        queuedAt: Date.now(),
        items: [
          {
            craftId: craft.id,
            craftName,
            amount: args.amount,
            durationMs: craft.duration,
            expPerCraft: craft.exp,
            materials: craft.materials,
            outputs: craft.output,
          },
        ],
      }),
    )

    return true
  }
}

import { buildBattleConsumableSimState } from '@/lib/battle/buildBattleConsumableSimState'
import { getGameClass } from '@/lib/character/getGameClass'
import { isConsumableResourceId } from '@/lib/items/consumableResourceIds'
import type { ConsumableResourceId } from '@/types/items/consumableResourceId'
import type { BattleConsumableSimState } from '@/types/battle/battleConsumableSimState'
import type { Character } from '@/types/character/character'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { ConsumableLoadout } from '@/types/skills/consumableLoadout'

export function getBattleConsumableSimContext(args: {
  character: Character
  consumableLoadout: ConsumableLoadout
  inventorySlots: InventorySlot[]
  autoUseHpThresholdPercent: number
  autoUseResourceThresholdPercent: number
}): BattleConsumableSimState {
  const resourceId = getGameClass(args.character.classId).combatResource.id
  const classResourceId: ConsumableResourceId = isConsumableResourceId(resourceId)
    ? resourceId
  : 'mp'

  return buildBattleConsumableSimState({
    loadout: args.consumableLoadout,
    inventorySlots: args.inventorySlots,
    hpThresholdPercent: args.autoUseHpThresholdPercent,
    resourceThresholdPercent: args.autoUseResourceThresholdPercent,
    classResourceId,
  })
}
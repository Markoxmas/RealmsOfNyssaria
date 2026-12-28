import type { RootState } from '@/app/rootReducer'

/** Consumable auto-use inputs snapshotted when a combat task is queued. */
export function createBattleQueueConsumableFields(state: RootState) {
  return {
    consumableLoadout: state.skills.consumableLoadout,
    autoUseHpThresholdPercent: state.settings.autoUseHpThresholdPercent,
    autoUseResourceThresholdPercent: state.settings.autoUseResourceThresholdPercent,
    inventorySlots: state.inventory.slots,
  }
}
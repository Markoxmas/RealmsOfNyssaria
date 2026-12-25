import { defaultItemsById } from '@/config/default/loaders/items'
import { defaultShopsById } from '@/config/default/loaders/shops'
import { shopSlotPurchased } from '@/features/shops/shopsSlice'
import { canAddItemAmountToSlots } from '@/lib/inventory/canAddItemAmountToSlots'
import { instantiateItemFromTemplate } from '@/lib/items/instantiateItemFromTemplate'
import { getShopSlotOffer } from '@/lib/shops/getShopSlotOffer'
import type { AppThunk } from '@/app/store'

type ShopItemBoughtArgs = {
  instanceId: string
  shopId: string
  slotIndex: number
}

/** Buys the selected shop slot when gold and inventory space allow it. */
export function shopItemBought(args: ShopItemBoughtArgs): AppThunk {
  return (dispatch, getState) => {
    const shop = defaultShopsById[args.shopId]
    if (!shop) {
      return
    }

    const instance = getState().shops.byInstanceId[args.instanceId]
    if (!instance || instance.shopId !== args.shopId) {
      return
    }

    const slot = instance.slots[args.slotIndex]
    if (!slot || slot.bought) {
      return
    }

    const offer = getShopSlotOffer(shop, args.slotIndex, slot.itemId)
    if (!offer) {
      return
    }

    const inventory = getState().inventory
    if (inventory.gold < offer.goldCost) {
      return
    }

    const item = instantiateItemFromTemplate(slot.itemId, defaultItemsById)
    if (!item) {
      return
    }

    if (!canAddItemAmountToSlots({ slots: inventory.slots, item, amount: offer.amount })) {
      return
    }

    dispatch(
      shopSlotPurchased({
        instanceId: args.instanceId,
        slotIndex: args.slotIndex,
        itemId: slot.itemId,
        goldCost: offer.goldCost,
        amount: offer.amount,
      }),
    )
  }
}

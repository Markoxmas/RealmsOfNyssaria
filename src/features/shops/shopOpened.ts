import { defaultShopsById } from '@/config/default/loaders/shops'
import { shopStockRolled } from '@/features/shops/shopsSlice'
import { formatLocalCalendarDate } from '@/lib/shops/formatLocalCalendarDate'
import { isShopRefreshDue } from '@/lib/shops/isShopRefreshDue'
import { rollShopStock } from '@/lib/shops/rollShopStock'
import type { AppThunk } from '@/app/store'

type ShopOpenedArgs = {
  instanceId: string
  shopId: string
  today?: string
  nextRandom?: () => number
}

/** Ensures shop stock exists and rerolls when the refresh calendar says it is due. */
export function shopOpened(args: ShopOpenedArgs): AppThunk {
  return (dispatch, getState) => {
    const shop = defaultShopsById[args.shopId]
    if (!shop) {
      return
    }

    const today = args.today ?? formatLocalCalendarDate(new Date())
    const nextRandom = args.nextRandom ?? Math.random
    const current = getState().shops.byInstanceId[args.instanceId]
    const needsRoll =
      current === undefined ||
      current.shopId !== args.shopId ||
      current.slots.length !== shop.slots.length ||
      isShopRefreshDue({
        shop,
        lastRefreshedOn: current.lastRefreshedOn,
        today,
      })

    if (!needsRoll) {
      return
    }

    dispatch(
      shopStockRolled({
        instanceId: args.instanceId,
        shopId: args.shopId,
        lastRefreshedOn: today,
        slots: rollShopStock(shop, nextRandom),
      }),
    )
  }
}

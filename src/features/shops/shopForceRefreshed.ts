import { defaultShopsById } from '@/config/default/loaders/shops'
import { shopStockRolled } from '@/features/shops/shopsSlice'
import { formatLocalCalendarDate } from '@/lib/shops/formatLocalCalendarDate'
import { rollShopStock } from '@/lib/shops/rollShopStock'
import type { AppThunk } from '@/app/store'

type ShopForceRefreshedArgs = {
  instanceId: string
  shopId: string
  today?: string
  nextRandom?: () => number
}

/** Temporary debug action: reroll shop stock immediately. */
export function shopForceRefreshed(args: ShopForceRefreshedArgs): AppThunk {
  return (dispatch) => {
    const shop = defaultShopsById[args.shopId]
    if (!shop) {
      return
    }

    const today = args.today ?? formatLocalCalendarDate(new Date())
    const nextRandom = args.nextRandom ?? Math.random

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

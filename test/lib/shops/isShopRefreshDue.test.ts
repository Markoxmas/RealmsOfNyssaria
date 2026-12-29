import { describe, expect, it } from 'vitest'
import { isShopRefreshDue } from '@/lib/shops/isShopRefreshDue'
import type { Shop } from '@/types/shops/shop'

const dailyShop: Shop = {
  id: 'daily',
  merchantName: 'Daily',
  image: 'test-merchant',
  slotGrid: [1, 1],
  refresh: 'daily',
  slots: [[{ itemId: 'palm-log', probability: 1, goldCost: 2, amount: 1 }]],
}

const weeklyShop: Shop = {
  ...dailyShop,
  id: 'weekly',
  refresh: 'weekly',
  refreshWeekday: 'monday',
}

const monthlyShop: Shop = {
  ...dailyShop,
  id: 'monthly',
  refresh: 'monthly',
}

describe('isShopRefreshDue', () => {
  it('is due when the shop has never been refreshed', () => {
    expect(
      isShopRefreshDue({ shop: dailyShop, lastRefreshedOn: undefined, today: '2026-12-25' }),
    ).toBe(true)
  })

  it('is not due for a daily shop on the same calendar date', () => {
    expect(
      isShopRefreshDue({
        shop: dailyShop,
        lastRefreshedOn: '2026-12-25',
        today: '2026-12-25',
      }),
    ).toBe(false)
  })

  it('is due for a daily shop on the next calendar date', () => {
    expect(
      isShopRefreshDue({
        shop: dailyShop,
        lastRefreshedOn: '2026-12-24',
        today: '2026-12-25',
      }),
    ).toBe(true)
  })

  it('is due for a weekly shop after the configured weekday passes', () => {
    expect(
      isShopRefreshDue({
        shop: weeklyShop,
        lastRefreshedOn: '2026-12-23',
        today: '2026-12-28',
      }),
    ).toBe(true)
  })

  it('is not due for a weekly shop before the next configured weekday', () => {
    expect(
      isShopRefreshDue({
        shop: weeklyShop,
        lastRefreshedOn: '2026-12-23',
        today: '2026-12-27',
      }),
    ).toBe(false)
  })

  it('is due for a monthly shop on the first of the next month', () => {
    expect(
      isShopRefreshDue({
        shop: monthlyShop,
        lastRefreshedOn: '2026-12-20',
        today: '2027-01-01',
      }),
    ).toBe(true)
  })

  it('is not due for a monthly shop later in the same month', () => {
    expect(
      isShopRefreshDue({
        shop: monthlyShop,
        lastRefreshedOn: '2026-12-20',
        today: '2026-12-31',
      }),
    ).toBe(false)
  })
})

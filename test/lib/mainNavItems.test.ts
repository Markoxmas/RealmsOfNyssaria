import { afterEach, describe, expect, it, vi } from 'vitest'

const coreRoutes = [
  '/character',
  '/skills',
  '/tasks',
  '/map',
  '/companions',
  '/inventory',
  '/upgrade',
  '/professions',
  '/quests',
  '/achievements',
  '/book-of-knowledge',
  '/settings',
] as const

describe('mainNavItems', () => {
  afterEach(() => {
    vi.resetModules()
    vi.doUnmock('@/app/devFeaturesEnabled')
  })

  it('includes all core player navigation entries', async () => {
    vi.resetModules()
    vi.doMock('@/app/devFeaturesEnabled', () => ({ devFeaturesEnabled: false }))
    const { mainNavItems } = await import('@/lib/mainNavItems')

    for (const route of coreRoutes) {
      expect(mainNavItems.some((item) => item.to === route)).toBe(true)
    }
    expect(mainNavItems).toHaveLength(coreRoutes.length)
  })

  it('appends dev nav items when dev features are enabled', async () => {
    vi.resetModules()
    vi.doMock('@/app/devFeaturesEnabled', () => ({ devFeaturesEnabled: true }))
    const { mainNavItems } = await import('@/lib/mainNavItems')

    expect(mainNavItems.some((item) => item.to === '/dev/map-builder')).toBe(true)
    expect(mainNavItems.length).toBeGreaterThan(coreRoutes.length)
  })
})

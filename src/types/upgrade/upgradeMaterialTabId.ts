export const upgradeMaterialTabIds = ['gems', 'enchantments', 'fuse'] as const

export type UpgradeMaterialTabId = (typeof upgradeMaterialTabIds)[number]
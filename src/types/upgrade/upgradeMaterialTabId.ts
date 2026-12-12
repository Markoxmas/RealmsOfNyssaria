export const upgradeMaterialTabIds = ['gems', 'enchantments'] as const

export type UpgradeMaterialTabId = (typeof upgradeMaterialTabIds)[number]
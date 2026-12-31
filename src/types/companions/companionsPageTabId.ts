export const companionsPageTabIds = ['pets', 'mounts'] as const

export type CompanionsPageTabId = (typeof companionsPageTabIds)[number]
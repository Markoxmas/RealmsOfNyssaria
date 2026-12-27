export const skillsPageTabIds = ['skill-tree', 'skills'] as const

export type SkillsPageTabId = (typeof skillsPageTabIds)[number]

export const achievementPageTabIds = ['monsters', 'items'] as const

export type AchievementPageTabId = (typeof achievementPageTabIds)[number]
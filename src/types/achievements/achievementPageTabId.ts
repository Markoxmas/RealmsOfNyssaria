export const achievementPageTabIds = [
  'monsters',
  'items',
  'professions',
  'quests',
  'companions',
] as const

export type AchievementPageTabId = (typeof achievementPageTabIds)[number]
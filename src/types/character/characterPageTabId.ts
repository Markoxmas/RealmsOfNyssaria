export const characterPageTabIds = ['character', 'achievements', 'reputation'] as const

export type CharacterPageTabId = (typeof characterPageTabIds)[number]
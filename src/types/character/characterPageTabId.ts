export const characterPageTabIds = ['character', 'achievements'] as const

export type CharacterPageTabId = (typeof characterPageTabIds)[number]
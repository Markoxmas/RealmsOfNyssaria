export type QuestLoreTextBlock = {
  text: string
}

export type QuestLoreImageBlock = {
  image: string
}

export type QuestLoreBlock = QuestLoreTextBlock | QuestLoreImageBlock

/** One lore screen: ordered text and image blocks. */
export type QuestLorePage = QuestLoreBlock[]
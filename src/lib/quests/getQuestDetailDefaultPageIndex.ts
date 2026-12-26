import type { QuestStatus } from '@/types/quests/questStatus'

/** Index into quest pager: lore pages first, then one detail page when lore exists. */
export function getQuestDetailDefaultPageIndex(args: {
  lorePageCount: number
  status: QuestStatus | undefined
}): number {
  if (args.lorePageCount === 0) {
    return 0
  }

  if (args.status === undefined) {
    return 0
  }

  return args.lorePageCount
}

export function getQuestPagerPageCount(lorePageCount: number): number {
  return lorePageCount === 0 ? 1 : lorePageCount + 1
}

export function isQuestDetailPageIndex(pageIndex: number, lorePageCount: number): boolean {
  return lorePageCount === 0 || pageIndex === lorePageCount
}
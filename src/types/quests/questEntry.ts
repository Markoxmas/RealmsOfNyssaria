import type { QuestStatus } from '@/types/quests/questStatus'

export type QuestEntry = {
  status: QuestStatus
  /** Kill counts for kill-type assignments, keyed by monster id. */
  killsByTargetId: Record<string, number>
}

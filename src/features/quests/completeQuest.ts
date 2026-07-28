import type { AppThunk } from '@/app/store'
import { defaultQuestsById } from '@/config/default/loaders/quests'
import { questCompleted } from '@/features/quests/questCompleted'
import { selectQuestEntry } from '@/features/quests/questsSlice'
import { areQuestAssignmentsComplete } from '@/lib/quests/areQuestAssignmentsComplete'
import { getQuestItemsToConsume } from '@/lib/quests/getQuestItemsToConsume'

/** Completes an ongoing quest when all assignments are done; grants rewards + exp. */
export function completeQuest(questId: string): AppThunk<boolean> {
  return (dispatch, getState) => {
    const quest = defaultQuestsById[questId]
    const state = getState()
    const entry = selectQuestEntry(state, questId)

    if (!quest || !entry || entry.status !== 'ongoing') {
      return false
    }

    if (
      !areQuestAssignmentsComplete({
        quest,
        entry,
        slots: state.inventory.slots,
      })
    ) {
      return false
    }

    dispatch(
      questCompleted({
        questId,
        rewards: quest.rewards,
        exp: quest.exp,
        consumedItems: getQuestItemsToConsume(quest),
      }),
    )

    return true
  }
}

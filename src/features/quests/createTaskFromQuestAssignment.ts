import type { AppThunk } from '@/app/store'
import { defaultCraftsById } from '@/config/default/loaders/crafting'
import { defaultItemsById } from '@/config/default/loaders/items'
import { defaultMonstersById, defaultMonstersConfig } from '@/config/default/loaders/monsters'
import { defaultProfessionsById, defaultProfessionsConfig } from '@/config/default/loaders/professions'
import { defaultQuestsById } from '@/config/default/loaders/quests'
import { selectCharacter } from '@/features/character/characterSlice'
import { selectSkillLoadout } from '@/features/skills/skillsSlice'
import { selectQuestEntry } from '@/features/quests/questsSlice'
import { selectProfessionLevel } from '@/features/professions/professionsSlice'
import { queueCraftFromInventory } from '@/features/professions/queueCraftFromInventory'
import { battleQueued, gatherQueued } from '@/features/tasks/tasksSlice'
import { characterToBattleCharacter } from '@/lib/battle/characterToBattleCharacter'
import { monsterToBattleCombatant } from '@/lib/battle/monsterToBattleCombatant'
import { getMaxCraftAmount } from '@/lib/professions/getMaxCraftAmount'
import { countItemInSlots } from '@/lib/inventory/countItemInSlots'
import { isGatherProfessionItem } from '@/lib/items/isGatherProfessionItem'
import { findMonsterDroppingItem } from '@/lib/monsters/findMonsterDroppingItem'
import { findProfessionForCraft } from '@/lib/quests/findProfessionForCraft'
import { getQuestAssignmentProgress } from '@/lib/quests/getQuestAssignmentProgress'
import { findMapPlaceActivityForGatherItem } from '@/lib/map/findMapPlaceActivityForGatherItem'
import { findMapPlaceActivityForMonster } from '@/lib/map/findMapPlaceActivityForMonster'
import { createQuestAssignmentTravelContext } from '@/lib/quests/createQuestAssignmentTravelContext'
import { createBattleQueueConsumableFields } from '@/lib/tasks/createBattleQueueConsumableFields'

type CreateTaskFromQuestAssignmentArgs = {
  questId: string
  assignmentIndex: number
}

/** Queues a task that advances the given quest assignment. */
export function createTaskFromQuestAssignment(
  args: CreateTaskFromQuestAssignmentArgs,
): AppThunk<boolean> {
  return (dispatch, getState) => {
    const quest = defaultQuestsById[args.questId]
    const state = getState()
    const entry = selectQuestEntry(state, args.questId)
    const assignment = quest?.assignments[args.assignmentIndex]

    if (!quest || !entry || entry.status !== 'ongoing' || !assignment) {
      return false
    }

    const current = getQuestAssignmentProgress({
      assignment,
      entry,
      slots: state.inventory.slots,
    })
    const remaining = assignment.amount - current
    if (remaining <= 0) {
      return false
    }

    const character = selectCharacter(state)
    const skillLoadout = selectSkillLoadout(state)
    const queuedAt = Date.now()

    switch (assignment.type) {
      case 'kill': {
        const monster = defaultMonstersById[assignment.targetId]
        if (!monster || character.hp <= 0) {
          return false
        }

        dispatch(
          battleQueued({
            queuedAt,
            travel: createQuestAssignmentTravelContext(
              state,
              findMapPlaceActivityForMonster(monster.id),
            ),
            characterName: character.name,
            characterTotalHp: character.totalHp,
            characterTotalResource: character.totalResource,
            character: characterToBattleCharacter(character, skillLoadout),
            estimationCharacter: character,
            skillLoadout,
            ...createBattleQueueConsumableFields(state),
            monsters: [
              {
                monsterId: monster.id,
                monsterName: monster.name,
                amount: remaining,
                lowGold: monster.lowGold,
                highGold: monster.highGold,
                monsterExp: monster.exp,
                itemDrops: monster.drops ?? [],
                monster: monsterToBattleCombatant(monster),
              },
            ],
          }),
        )
        return true
      }

      case 'gather': {
        const item = defaultItemsById[assignment.targetId]
        if (!item || !isGatherProfessionItem(item)) {
          return false
        }

        const profession = defaultProfessionsById[item.subtype]
        const professionLevel = selectProfessionLevel(state, item.subtype)
        if (!profession || profession.kind !== 'gather' || professionLevel < item.level) {
          return false
        }

        dispatch(
          gatherQueued({
            professionName: profession.name,
            queuedAt,
            travel: createQuestAssignmentTravelContext(
              state,
              findMapPlaceActivityForGatherItem(item.id),
            ),
            items: [
              {
                itemId: item.id,
                itemName: item.name,
                amount: remaining,
                durationMs: item.duration,
              },
            ],
          }),
        )
        return true
      }

      case 'craft': {
        const craft = defaultCraftsById[assignment.targetId]
        const profession = findProfessionForCraft(
          assignment.targetId,
          defaultProfessionsConfig.professions,
        )
        if (!craft || !profession) {
          return false
        }

        const professionLevel = selectProfessionLevel(state, profession.id)
        const maxAmount = getMaxCraftAmount(state.inventory.slots, craft.materials)
        const amount = Math.min(remaining, maxAmount)
        if (amount <= 0) {
          return false
        }

        return dispatch(
          queueCraftFromInventory({
            professionId: profession.id,
            professionName: profession.name,
            craftId: craft.id,
            amount,
            professionLevel,
          }),
        )
      }

      case 'collect': {
        const item = defaultItemsById[assignment.targetId]
        const monster = findMonsterDroppingItem(
          assignment.targetId,
          defaultMonstersConfig.monsters,
        )
        if (!item || !monster || character.hp <= 0) {
          return false
        }

        // Still need this many more in inventory; farm until that many drop.
        const needed = remaining

        dispatch(
          battleQueued({
            queuedAt,
            travel: createQuestAssignmentTravelContext(
              state,
              findMapPlaceActivityForMonster(monster.id),
            ),
            characterName: character.name,
            characterTotalHp: character.totalHp,
            characterTotalResource: character.totalResource,
            character: characterToBattleCharacter(character, skillLoadout),
            estimationCharacter: character,
            skillLoadout,
            ...createBattleQueueConsumableFields(state),
            monsters: [
              {
                monsterId: monster.id,
                monsterName: monster.name,
                amount: needed,
                lowGold: monster.lowGold,
                highGold: monster.highGold,
                monsterExp: monster.exp,
                itemDrops: monster.drops ?? [],
                monster: monsterToBattleCombatant(monster),
                collectUntil: {
                  itemId: item.id,
                  itemName: item.name,
                  amount: needed,
                  inventoryBaseline: countItemInSlots(state.inventory.slots, item.id),
                },
              },
            ],
          }),
        )
        return true
      }

      default:
        return false
    }
  }
}

import { isBossRespawnInterval } from '@/lib/bosses/isBossRespawnInterval'
import { isPersistedAchievementsState } from '@/lib/persist/isPersistedAchievementsState'
import { isPersistedReputationState } from '@/lib/persist/isPersistedReputationState'
import { isPersistedCharacterState } from '@/lib/persist/isPersistedCharacterState'
import { isPersistedInventoryState } from '@/lib/persist/isPersistedInventoryState'
import { isPersistedProfessionsState } from '@/lib/persist/isPersistedProfessionsState'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import { consumableLoadoutSlotCount } from '@/types/skills/consumableLoadoutSlotCount'
import { skillLoadoutSlotCount } from '@/types/skills/skillLoadoutSlotCount'
import type { PersistedState } from '@/types/persist/persistedState'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { CraftStack } from '@/types/professions/craftStack'
import type { QuestEntry } from '@/types/quests/questEntry'
import type { BattleTask } from '@/types/tasks/battleTask'
import type { BossTask } from '@/types/tasks/bossTask'
import type { CraftTask } from '@/types/tasks/craftTask'
import type { DungeonTask } from '@/types/tasks/dungeonTask'
import type { GatherTask } from '@/types/tasks/gatherTask'
import type { ResurrectionTask } from '@/types/tasks/resurrectionTask'
import type { TravelTask } from '@/types/tasks/travelTask'
import type { TaskItem } from '@/types/tasks/taskItem'

function isCraftStack(value: unknown): value is CraftStack {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const stack = value as Record<string, unknown>

  return (
    typeof stack.id === 'string' &&
    stack.id.length > 0 &&
    typeof stack.amount === 'number' &&
    Number.isInteger(stack.amount) &&
    stack.amount > 0
  )
}

function isGatherTask(value: unknown): value is GatherTask {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const task = value as Record<string, unknown>

  return (
    task.kind === 'gather' &&
    typeof task.id === 'string' &&
    task.id.length > 0 &&
    typeof task.professionName === 'string' &&
    typeof task.itemId === 'string' &&
    typeof task.itemName === 'string' &&
    typeof task.amount === 'number' &&
    Number.isInteger(task.amount) &&
    task.amount > 0 &&
    typeof task.durationMs === 'number' &&
    Number.isFinite(task.durationMs) &&
    task.durationMs > 0 &&
    typeof task.startedAt === 'number' &&
    Number.isFinite(task.startedAt) &&
    typeof task.endsAt === 'number' &&
    Number.isFinite(task.endsAt) &&
    typeof task.grantedAmount === 'number' &&
    Number.isInteger(task.grantedAmount) &&
    task.grantedAmount >= 0
  )
}

function isTravelTask(value: unknown): value is TravelTask {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const task = value as Record<string, unknown>

  return (
    task.kind === 'travel' &&
    typeof task.id === 'string' &&
    task.id.length > 0 &&
    typeof task.destinationPlaceName === 'string' &&
    typeof task.fromPartId === 'string' &&
    typeof task.fromRow === 'number' &&
    Number.isInteger(task.fromRow) &&
    typeof task.fromCol === 'number' &&
    Number.isInteger(task.fromCol) &&
    typeof task.toPartId === 'string' &&
    typeof task.toRow === 'number' &&
    Number.isInteger(task.toRow) &&
    typeof task.toCol === 'number' &&
    Number.isInteger(task.toCol) &&
    typeof task.distanceSquares === 'number' &&
    Number.isInteger(task.distanceSquares) &&
    task.distanceSquares > 0 &&
    (task.travelSpeed === undefined ||
      (typeof task.travelSpeed === 'number' &&
        Number.isFinite(task.travelSpeed) &&
        task.travelSpeed > 0)) &&
    (task.path === undefined ||
      (Array.isArray(task.path) &&
        task.path.every(
          (step) =>
            typeof step === 'object' &&
            step !== null &&
            typeof (step as { partId?: unknown }).partId === 'string' &&
            typeof (step as { row?: unknown }).row === 'number' &&
            typeof (step as { col?: unknown }).col === 'number',
        ))) &&
    (task.ownedMountIds === undefined ||
      (Array.isArray(task.ownedMountIds) &&
        task.ownedMountIds.every((mountId) => typeof mountId === 'string'))) &&
    typeof task.startedAt === 'number' &&
    Number.isFinite(task.startedAt) &&
    typeof task.endsAt === 'number' &&
    Number.isFinite(task.endsAt) &&
    typeof task.grantedArrival === 'boolean'
  )
}

function isCraftTask(value: unknown): value is CraftTask {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const task = value as Record<string, unknown>

  return (
    task.kind === 'craft' &&
    typeof task.id === 'string' &&
    task.id.length > 0 &&
    typeof task.professionId === 'string' &&
    typeof task.professionName === 'string' &&
    typeof task.craftId === 'string' &&
    typeof task.craftName === 'string' &&
    typeof task.amount === 'number' &&
    Number.isInteger(task.amount) &&
    task.amount > 0 &&
    typeof task.durationMs === 'number' &&
    Number.isFinite(task.durationMs) &&
    task.durationMs > 0 &&
    typeof task.expPerCraft === 'number' &&
    Number.isInteger(task.expPerCraft) &&
    task.expPerCraft >= 0 &&
    Array.isArray(task.materials) &&
    task.materials.length > 0 &&
    task.materials.every(isCraftStack) &&
    Array.isArray(task.outputs) &&
    task.outputs.length > 0 &&
    task.outputs.every(isCraftStack) &&
    typeof task.startedAt === 'number' &&
    Number.isFinite(task.startedAt) &&
    typeof task.endsAt === 'number' &&
    Number.isFinite(task.endsAt) &&
    typeof task.grantedAmount === 'number' &&
    Number.isInteger(task.grantedAmount) &&
    task.grantedAmount >= 0
  )
}

function isBattleEvent(value: unknown): value is BattleEvent {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const event = value as Record<string, unknown>

  return (
    typeof event.at === 'number' &&
    Number.isFinite(event.at) &&
    typeof event.battleIndex === 'number' &&
    Number.isInteger(event.battleIndex) &&
    (event.attacker === 'character' || event.attacker === 'monster') &&
    typeof event.damage === 'number' &&
    Number.isFinite(event.damage) &&
    typeof event.characterHp === 'number' &&
    Number.isFinite(event.characterHp) &&
    typeof event.characterMaxHp === 'number' &&
    Number.isFinite(event.characterMaxHp) &&
    typeof event.characterShield === 'number' &&
    Number.isFinite(event.characterShield) &&
    typeof event.monsterHp === 'number' &&
    Number.isFinite(event.monsterHp) &&
    typeof event.isCrit === 'boolean' &&
    typeof event.isBlocked === 'boolean' &&
    typeof event.heal === 'number' &&
    Number.isFinite(event.heal)
  )
}

function isBattleItemDrop(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const drop = value as Record<string, unknown>

  return (
    typeof drop.itemId === 'string' &&
    drop.itemId.length > 0 &&
    typeof drop.amount === 'number' &&
    Number.isInteger(drop.amount) &&
    drop.amount > 0
  )
}

function isBattleKillDrops(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const kill = value as Record<string, unknown>
  return (
    typeof kill.gold === 'number' &&
    Number.isInteger(kill.gold) &&
    kill.gold >= 0 &&
    Array.isArray(kill.items) &&
    kill.items.every(isBattleItemDrop)
  )
}

function isBattleTaskCollectGoal(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const goal = value as Record<string, unknown>
  return (
    typeof goal.itemId === 'string' &&
    goal.itemId.length > 0 &&
    typeof goal.itemName === 'string' &&
    typeof goal.amount === 'number' &&
    Number.isInteger(goal.amount) &&
    goal.amount > 0 &&
    typeof goal.inventoryBaseline === 'number' &&
    Number.isInteger(goal.inventoryBaseline) &&
    goal.inventoryBaseline >= 0
  )
}

function isBattleTask(value: unknown): value is BattleTask {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const task = value as Record<string, unknown>
  const drops = task.drops

  if (typeof drops !== 'object' || drops === null) {
    return false
  }

  const dropsRecord = drops as Record<string, unknown>
  const hasValidCollectGoal =
    task.collectGoal === undefined || isBattleTaskCollectGoal(task.collectGoal)

  return (
    task.kind === 'battle' &&
    typeof task.id === 'string' &&
    task.id.length > 0 &&
    typeof task.monsterId === 'string' &&
    typeof task.monsterName === 'string' &&
    typeof task.amount === 'number' &&
    Number.isInteger(task.amount) &&
    task.amount > 0 &&
    typeof task.monsterMaxHp === 'number' &&
    Number.isFinite(task.monsterMaxHp) &&
    typeof task.expPerKill === 'number' &&
    Number.isInteger(task.expPerKill) &&
    task.expPerKill >= 0 &&
    typeof task.grantedKills === 'number' &&
    Number.isInteger(task.grantedKills) &&
    task.grantedKills >= 0 &&
    typeof task.characterName === 'string' &&
    typeof task.characterTotalHp === 'number' &&
    Number.isFinite(task.characterTotalHp) &&
    typeof task.characterHpAtStart === 'number' &&
    Number.isFinite(task.characterHpAtStart) &&
    typeof task.startedAt === 'number' &&
    Number.isFinite(task.startedAt) &&
    typeof task.endsAt === 'number' &&
    Number.isFinite(task.endsAt) &&
    Array.isArray(task.events) &&
    task.events.every(isBattleEvent) &&
    (task.outcome === 'characterWon' ||
      task.outcome === 'monsterWon' ||
      task.outcome === 'maxEventsReached' ||
      task.outcome === 'timeLimitReached') &&
    typeof dropsRecord.gold === 'number' &&
    Number.isInteger(dropsRecord.gold) &&
    dropsRecord.gold >= 0 &&
    Array.isArray(dropsRecord.items) &&
    dropsRecord.items.every(isBattleItemDrop) &&
    Array.isArray(task.dropsByKill) &&
    task.dropsByKill.every(isBattleKillDrops) &&
    hasValidCollectGoal
  )
}

function isDungeonFightInfo(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const fight = value as Record<string, unknown>
  return (
    typeof fight.monsterId === 'string' &&
    fight.monsterId.length > 0 &&
    typeof fight.monsterName === 'string' &&
    typeof fight.monsterMaxHp === 'number' &&
    Number.isFinite(fight.monsterMaxHp) &&
    typeof fight.exp === 'number' &&
    Number.isInteger(fight.exp) &&
    fight.exp >= 0
  )
}

function isDungeonTask(value: unknown): value is DungeonTask {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const task = value as Record<string, unknown>
  const drops = task.drops

  if (typeof drops !== 'object' || drops === null) {
    return false
  }

  const dropsRecord = drops as Record<string, unknown>

  return (
    task.kind === 'dungeon' &&
    typeof task.id === 'string' &&
    task.id.length > 0 &&
    typeof task.dungeonId === 'string' &&
    typeof task.dungeonName === 'string' &&
    typeof task.amount === 'number' &&
    Number.isInteger(task.amount) &&
    task.amount > 0 &&
    Array.isArray(task.sequence) &&
    task.sequence.length > 0 &&
    task.sequence.every(isDungeonFightInfo) &&
    typeof task.grantedKills === 'number' &&
    Number.isInteger(task.grantedKills) &&
    task.grantedKills >= 0 &&
    typeof task.characterName === 'string' &&
    typeof task.characterTotalHp === 'number' &&
    Number.isFinite(task.characterTotalHp) &&
    typeof task.characterHpAtStart === 'number' &&
    Number.isFinite(task.characterHpAtStart) &&
    typeof task.startedAt === 'number' &&
    Number.isFinite(task.startedAt) &&
    typeof task.endsAt === 'number' &&
    Number.isFinite(task.endsAt) &&
    Array.isArray(task.events) &&
    task.events.every(isBattleEvent) &&
    (task.outcome === 'characterWon' ||
      task.outcome === 'monsterWon' ||
      task.outcome === 'maxEventsReached' ||
      task.outcome === 'timeLimitReached') &&
    typeof dropsRecord.gold === 'number' &&
    Number.isInteger(dropsRecord.gold) &&
    dropsRecord.gold >= 0 &&
    Array.isArray(dropsRecord.items) &&
    dropsRecord.items.every(isBattleItemDrop) &&
    Array.isArray(task.dropsByKill) &&
    task.dropsByKill.every(isBattleKillDrops)
  )
}

function isBossTask(value: unknown): value is BossTask {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const task = value as Record<string, unknown>
  const drops = task.drops

  if (typeof drops !== 'object' || drops === null) {
    return false
  }

  const dropsRecord = drops as Record<string, unknown>

  return (
    task.kind === 'boss' &&
    typeof task.id === 'string' &&
    task.id.length > 0 &&
    typeof task.monsterId === 'string' &&
    typeof task.monsterName === 'string' &&
    task.amount === 1 &&
    typeof task.monsterMaxHp === 'number' &&
    Number.isFinite(task.monsterMaxHp) &&
    typeof task.expPerKill === 'number' &&
    Number.isInteger(task.expPerKill) &&
    task.expPerKill >= 0 &&
    isBossRespawnInterval(task.respawnInterval) &&
    typeof task.grantedKills === 'number' &&
    Number.isInteger(task.grantedKills) &&
    task.grantedKills >= 0 &&
    typeof task.characterName === 'string' &&
    typeof task.characterTotalHp === 'number' &&
    Number.isFinite(task.characterTotalHp) &&
    typeof task.characterHpAtStart === 'number' &&
    Number.isFinite(task.characterHpAtStart) &&
    typeof task.startedAt === 'number' &&
    Number.isFinite(task.startedAt) &&
    typeof task.endsAt === 'number' &&
    Number.isFinite(task.endsAt) &&
    Array.isArray(task.events) &&
    task.events.every(isBattleEvent) &&
    (task.outcome === 'characterWon' ||
      task.outcome === 'monsterWon' ||
      task.outcome === 'maxEventsReached' ||
      task.outcome === 'timeLimitReached') &&
    typeof dropsRecord.gold === 'number' &&
    Number.isInteger(dropsRecord.gold) &&
    dropsRecord.gold >= 0 &&
    Array.isArray(dropsRecord.items) &&
    dropsRecord.items.every(isBattleItemDrop) &&
    Array.isArray(task.dropsByKill) &&
    task.dropsByKill.every(isBattleKillDrops)
  )
}

function isQuestEntry(value: unknown): value is QuestEntry {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const entry = value as Record<string, unknown>
  const kills = entry.killsByTargetId

  if (typeof kills !== 'object' || kills === null) {
    return false
  }

  const killsRecord = kills as Record<string, unknown>
  const killValuesValid = Object.values(killsRecord).every(
    (count) => typeof count === 'number' && Number.isInteger(count) && count >= 0,
  )

  return (
    (entry.status === 'ongoing' || entry.status === 'completed') && killValuesValid
  )
}

function isResurrectionTask(value: unknown): value is ResurrectionTask {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const task = value as Record<string, unknown>

  return (
    task.kind === 'resurrection' &&
    typeof task.id === 'string' &&
    task.id.length > 0 &&
    typeof task.monsterId === 'string' &&
    typeof task.monsterName === 'string' &&
    typeof task.characterName === 'string' &&
    typeof task.characterTotalHp === 'number' &&
    Number.isFinite(task.characterTotalHp) &&
    typeof task.characterTotalResource === 'number' &&
    Number.isFinite(task.characterTotalResource) &&
    typeof task.startedAt === 'number' &&
    Number.isFinite(task.startedAt) &&
    typeof task.endsAt === 'number' &&
    Number.isFinite(task.endsAt) &&
    task.endsAt >= task.startedAt
  )
}

function isTaskItem(value: unknown): value is TaskItem {
  return (
    isGatherTask(value) ||
    isCraftTask(value) ||
    isBattleTask(value) ||
    isDungeonTask(value) ||
    isBossTask(value) ||
    isTravelTask(value) ||
    isResurrectionTask(value)
  )
}

function isShopSlotStock(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const slot = value as Record<string, unknown>
  return typeof slot.itemId === 'string' && slot.itemId.length > 0 && typeof slot.bought === 'boolean'
}

function isShopInstanceState(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const instance = value as Record<string, unknown>
  return (
    typeof instance.shopId === 'string' &&
    instance.shopId.length > 0 &&
    typeof instance.lastRefreshedOn === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(instance.lastRefreshedOn) &&
    Array.isArray(instance.slots) &&
    instance.slots.every(isShopSlotStock)
  )
}

function isShopsState(value: unknown): value is PersistedState['shops'] {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const shops = value as Record<string, unknown>
  const byInstanceId = shops.byInstanceId
  if (typeof byInstanceId !== 'object' || byInstanceId === null) {
    return false
  }

  return Object.values(byInstanceId as Record<string, unknown>).every(isShopInstanceState)
}

function isSkillLoadoutEntry(value: unknown): value is string | null {
  return value === null || (typeof value === 'string' && value.length > 0)
}

function isPersistedSkillLoadout(value: unknown): value is SkillLoadout {
  if (!Array.isArray(value) || value.length !== skillLoadoutSlotCount) {
    return false
  }

  return value.every(isSkillLoadoutEntry)
}

function isPersistedConsumableLoadout(value: unknown): boolean {
  if (!Array.isArray(value) || value.length !== consumableLoadoutSlotCount) {
    return false
  }

  return value.every(isSkillLoadoutEntry)
}

function isSkillTreeRanks(value: unknown): boolean {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false
  }

  return Object.entries(value as Record<string, unknown>).every(
    ([nodeId, rank]) =>
      nodeId.length > 0 && typeof rank === 'number' && Number.isInteger(rank) && rank >= 0,
  )
}

function isPersistedSettingsState(value: unknown): value is PersistedState['settings'] {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const settings = value as Record<string, unknown>
  return (
    typeof settings.autoUseHpThresholdPercent === 'number' &&
    Number.isFinite(settings.autoUseHpThresholdPercent) &&
    typeof settings.autoUseResourceThresholdPercent === 'number' &&
    Number.isFinite(settings.autoUseResourceThresholdPercent)
  )
}

function isSkillsState(value: unknown): value is PersistedState['skills'] {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const skills = value as Record<string, unknown>
  if (!isPersistedSkillLoadout(skills.loadout)) {
    return false
  }

  if (
    skills.consumableLoadout !== undefined &&
    !isPersistedConsumableLoadout(skills.consumableLoadout)
  ) {
    return false
  }

  // Older saves may omit skillTreeRanks; treat missing as empty in loadPersistedState.
  if (skills.skillTreeRanks !== undefined && !isSkillTreeRanks(skills.skillTreeRanks)) {
    return false
  }

  return true
}

function isMountsState(value: unknown): value is NonNullable<PersistedState['mounts']> {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const mounts = value as Record<string, unknown>
  const ownedMountIds = mounts.ownedMountIds

  if (!Array.isArray(ownedMountIds)) {
    return false
  }

  return ownedMountIds.every((id) => typeof id === 'string' && id.length > 0)
}

function isPetLoadout(value: unknown): value is NonNullable<PersistedState['pets']>['loadout'] {
  if (!Array.isArray(value) || value.length !== 3) {
    return false
  }

  return value.every(
    (entry) => entry === null || (typeof entry === 'string' && entry.length > 0),
  )
}

function isPetsState(value: unknown): value is NonNullable<PersistedState['pets']> {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const pets = value as Record<string, unknown>
  const ownedPetIds = pets.ownedPetIds

  if (!Array.isArray(ownedPetIds)) {
    return false
  }

  if (!isPetLoadout(pets.loadout)) {
    return false
  }

  const activeBuffAbilityKeys = pets.activeBuffAbilityKeys
  if (
    activeBuffAbilityKeys !== undefined &&
    (!Array.isArray(activeBuffAbilityKeys) ||
      !activeBuffAbilityKeys.every((key) => typeof key === 'string' && key.length > 0))
  ) {
    return false
  }

  const activeCollectTasksByPetId = pets.activeCollectTasksByPetId
  if (
    activeCollectTasksByPetId !== undefined &&
    (typeof activeCollectTasksByPetId !== 'object' || activeCollectTasksByPetId === null)
  ) {
    return false
  }

  const pendingCollectLoot = pets.pendingCollectLoot
  if (pendingCollectLoot !== undefined) {
    if (typeof pendingCollectLoot !== 'object' || pendingCollectLoot === null) {
      return false
    }

    if (
      !Object.entries(pendingCollectLoot).every(
        ([itemId, amount]) =>
          typeof itemId === 'string' &&
          itemId.length > 0 &&
          typeof amount === 'number' &&
          Number.isInteger(amount) &&
          amount > 0,
      )
    ) {
      return false
    }
  }

  return ownedPetIds.every((id) => typeof id === 'string' && id.length > 0)
}

function isBossesState(value: unknown): value is PersistedState['bosses'] {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const bosses = value as Record<string, unknown>
  const lastCreditedIntervalIndexById = bosses.lastCreditedIntervalIndexById

  if (typeof lastCreditedIntervalIndexById !== 'object' || lastCreditedIntervalIndexById === null) {
    return false
  }

  return Object.entries(lastCreditedIntervalIndexById as Record<string, unknown>).every(
    ([bossId, intervalIndex]) =>
      typeof bossId === 'string' &&
      bossId.length > 0 &&
      typeof intervalIndex === 'number' &&
      Number.isInteger(intervalIndex),
  )
}

export function isPersistedState(value: unknown): value is PersistedState {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const state = value as Record<string, unknown>
  const map = state.map
  const tasks = state.tasks
  const quests = state.quests
  const bosses = state.bosses
  const shops = state.shops
  const skills = state.skills
  const character = state.character
  const inventory = state.inventory
  const professions = state.professions
  const settings = state.settings
  const mounts = state.mounts
  const pets = state.pets
  const achievements = state.achievements
  const reputation = state.reputation

  if (state.schemaVersion !== undefined && typeof state.schemaVersion !== 'number') {
    return false
  }

  if (typeof map !== 'object' || map === null) {
    return false
  }

  if (typeof tasks !== 'object' || tasks === null) {
    return false
  }

  if (typeof quests !== 'object' || quests === null) {
    return false
  }

  // Older saves may omit bosses; treat missing as empty in loadPersistedState.
  if (bosses !== undefined && !isBossesState(bosses)) {
    return false
  }

  // Older saves may omit shops; treat missing as empty in loadPersistedState.
  if (shops !== undefined && !isShopsState(shops)) {
    return false
  }

  // Older saves may omit skills; treat missing as empty in loadPersistedState.
  if (skills !== undefined && !isSkillsState(skills)) {
    return false
  }

  if (character !== undefined && !isPersistedCharacterState(character)) {
    return false
  }

  if (inventory !== undefined && !isPersistedInventoryState(inventory)) {
    return false
  }

  if (professions !== undefined && !isPersistedProfessionsState(professions)) {
    return false
  }

  if (settings !== undefined && !isPersistedSettingsState(settings)) {
    return false
  }

  if (mounts !== undefined && !isMountsState(mounts)) {
    return false
  }

  if (pets !== undefined && !isPetsState(pets)) {
    return false
  }

  if (achievements !== undefined && !isPersistedAchievementsState(achievements)) {
    return false
  }

  if (reputation !== undefined && !isPersistedReputationState(reputation)) {
    return false
  }

  const mapRecord = map as Record<string, unknown>
  const tasksRecord = tasks as Record<string, unknown>
  const questsRecord = quests as Record<string, unknown>
  const byId = questsRecord.byId

  if (typeof byId !== 'object' || byId === null) {
    return false
  }

  const entriesValid = Object.values(byId as Record<string, unknown>).every(isQuestEntry)

  return (
    typeof mapRecord.row === 'number' &&
    Number.isInteger(mapRecord.row) &&
    typeof mapRecord.col === 'number' &&
    Number.isInteger(mapRecord.col) &&
    Array.isArray(tasksRecord.items) &&
    tasksRecord.items.every(isTaskItem) &&
    (tasksRecord.combatProfileFingerprint === undefined ||
      typeof tasksRecord.combatProfileFingerprint === 'string') &&
    entriesValid
  )
}

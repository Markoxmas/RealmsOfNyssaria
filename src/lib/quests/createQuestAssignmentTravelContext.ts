import type { RootState } from '@/app/store'
import { selectCharacter, selectCharacterMapLocation } from '@/features/character/characterSlice'
import { createTaskQueueTravelContext } from '@/lib/tasks/createTaskQueueTravelContext'
import type { TaskQueueTravelContext } from '@/lib/tasks/appendTravelBeforeActivity'
import type { PlaceActivityContext } from '@/types/map/placeActivityContext'

export function createQuestAssignmentTravelContext(
  state: RootState,
  place: PlaceActivityContext | undefined,
): TaskQueueTravelContext | undefined {
  if (!place) {
    return undefined
  }

  const character = selectCharacter(state)

  return createTaskQueueTravelContext(
    selectCharacterMapLocation(state),
    character.travelSpeed,
    state.mounts?.ownedMountIds ?? [],
    place,
  )
}
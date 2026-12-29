import type { TaskQueueTravelContext } from '@/lib/tasks/appendTravelBeforeActivity'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { PlaceActivityContext } from '@/types/map/placeActivityContext'

export function createTaskQueueTravelContext(
  characterMapLocation: CharacterMapLocation,
  travelSpeed: number,
  ownedMountIds: string[],
  place: PlaceActivityContext,
): TaskQueueTravelContext {
  return {
    characterMapLocation,
    travelSpeed,
    ownedMountIds,
    activityLocation: {
      partId: place.partId,
      row: place.row,
      col: place.col,
      placeName: place.placeName,
    },
  }
}

import type { DungeonTask } from '@/types/tasks/dungeonTask'
import type { DungeonFightInfo } from '@/types/tasks/dungeonFightInfo'

export function getDungeonFightAtIndex(
  task: Pick<DungeonTask, 'sequence'>,
  battleIndex: number,
): DungeonFightInfo | undefined {
  if (task.sequence.length === 0) {
    return undefined
  }

  return task.sequence[battleIndex % task.sequence.length]
}

import type { BattleTask } from '@/types/tasks/battleTask'
import type { BossTask } from '@/types/tasks/bossTask'
import type { CraftTask } from '@/types/tasks/craftTask'
import type { DungeonTask } from '@/types/tasks/dungeonTask'
import type { GatherTask } from '@/types/tasks/gatherTask'
import type { ResurrectionTask } from '@/types/tasks/resurrectionTask'
import type { TravelTask } from '@/types/tasks/travelTask'

export type TaskItem =
  | GatherTask
  | BattleTask
  | CraftTask
  | DungeonTask
  | BossTask
  | TravelTask
  | ResurrectionTask
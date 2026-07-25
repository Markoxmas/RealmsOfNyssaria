import type { ProfessionProgress } from '@/types/professions/professionProgress'

export function createInitialProfessionProgress(): ProfessionProgress {
  return {
    level: 1,
    exp: 0,
  }
}

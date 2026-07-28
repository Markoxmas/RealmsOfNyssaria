import type { CraftStack } from '@/types/professions/craftStack'

export function scaleCraftStacks(stacks: CraftStack[], amount: number): CraftStack[] {
  return stacks.map((stack) => ({
    id: stack.id,
    amount: stack.amount * amount,
  }))
}

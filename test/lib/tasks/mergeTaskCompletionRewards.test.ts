import { describe, expect, it } from 'vitest'
import { mergeTaskCompletionRewards } from '@/lib/tasks/mergeTaskCompletionRewards'
import type { TaskCompletionRewards } from '@/types/tasks/taskCompletionRewards'

describe('mergeTaskCompletionRewards', () => {
  it('merges gold, items, and profession experience', () => {
    const summaries: TaskCompletionRewards[] = [
      {
        sourceLabel: 'Mining: Iron',
        gold: 10,
        items: [{ itemId: 'iron-ore', amount: 2 }],
        professionExp: [
          { professionId: 'mining', professionName: 'Mining', amount: 20 },
        ],
      },
      {
        sourceLabel: 'Battle: Monkey',
        gold: 5,
        items: [
          { itemId: 'iron-ore', amount: 1 },
          { itemId: 'palm-log', amount: 4 },
        ],
        professionExp: [
          { professionId: 'mining', professionName: 'Mining', amount: 30 },
        ],
      },
    ]

    expect(mergeTaskCompletionRewards(summaries)).toEqual({
      sourceLabel: '',
      gold: 15,
      items: [
        { itemId: 'iron-ore', amount: 3 },
        { itemId: 'palm-log', amount: 4 },
      ],
      professionExp: [{ professionId: 'mining', professionName: 'Mining', amount: 50 }],
    })
  })
})
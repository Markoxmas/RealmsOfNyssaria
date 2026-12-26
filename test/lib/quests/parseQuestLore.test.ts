import { describe, expect, it } from 'vitest'
import { parseQuestLore } from '@/lib/quests/parseQuestLore'

describe('parseQuestLore', () => {
  it('parses pages of text and image blocks', () => {
    const lore = parseQuestLore(
      [
        [{ text: 'Page one' }, { image: 'scene-a' }],
        [{ text: 'Page two' }],
      ],
      'quest-a',
    )

    expect(lore).toHaveLength(2)
    expect(lore?.[0]).toEqual([{ text: 'Page one' }, { image: 'scene-a' }])
  })

  it('returns undefined when lore is omitted', () => {
    expect(parseQuestLore(undefined, 'quest-a')).toBeUndefined()
  })

  it('rejects blocks with both text and image', () => {
    expect(() =>
      parseQuestLore([[{ text: 'A', image: 'b' }]], 'quest-a'),
    ).toThrow('either "text" or "image"')
  })
})
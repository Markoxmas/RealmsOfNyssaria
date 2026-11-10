import { describe, expect, it } from 'vitest'
import { isQuestAssignmentType } from '@/lib/quests/isQuestAssignmentType'

describe('isQuestAssignmentType', () => {
  it('accepts kill, gather, craft, and collect assignment types', () => {
    expect(isQuestAssignmentType('kill')).toBe(true)
    expect(isQuestAssignmentType('collect')).toBe(true)
  })

  it('rejects unknown assignment type strings', () => {
    expect(isQuestAssignmentType('deliver')).toBe(false)
  })
})

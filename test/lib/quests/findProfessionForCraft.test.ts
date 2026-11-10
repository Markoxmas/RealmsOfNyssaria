import { describe, expect, it } from 'vitest'
import { defaultProfessionsConfig } from '@/config/default/loaders/professions'
import { findProfessionForCraft } from '@/lib/quests/findProfessionForCraft'

describe('findProfessionForCraft', () => {
  it('returns the craft profession that lists the recipe id', () => {
    const profession = findProfessionForCraft('sand-bar', defaultProfessionsConfig.professions)

    expect(profession?.id).toBe('smithing')
    expect(profession?.kind).toBe('craft')
  })

  it('returns undefined when no craft profession owns the recipe', () => {
    expect(findProfessionForCraft('missing-craft', defaultProfessionsConfig.professions)).toBeUndefined()
  })
})

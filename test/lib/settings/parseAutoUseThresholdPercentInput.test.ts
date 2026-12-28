import { describe, expect, it } from 'vitest'
import { parseAutoUseThresholdPercentInput } from '@/lib/settings/parseAutoUseThresholdPercentInput'

describe('parseAutoUseThresholdPercentInput', () => {
  it('accepts whole numbers from 1 to 100', () => {
    expect(parseAutoUseThresholdPercentInput('1')).toBe(1)
    expect(parseAutoUseThresholdPercentInput('20')).toBe(20)
    expect(parseAutoUseThresholdPercentInput('100')).toBe(100)
    expect(parseAutoUseThresholdPercentInput(' 42 ')).toBe(42)
  })

  it('rejects empty, non-numeric, fractional, or out-of-range values', () => {
    expect(parseAutoUseThresholdPercentInput('')).toBeNull()
    expect(parseAutoUseThresholdPercentInput('abc')).toBeNull()
    expect(parseAutoUseThresholdPercentInput('20.5')).toBeNull()
    expect(parseAutoUseThresholdPercentInput('0')).toBeNull()
    expect(parseAutoUseThresholdPercentInput('101')).toBeNull()
  })
})
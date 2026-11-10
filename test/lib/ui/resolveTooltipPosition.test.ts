import { describe, expect, it } from 'vitest'
import { resolveTooltipPosition } from '@/lib/ui/resolveTooltipPosition'

const viewport = { viewportWidth: 400, viewportHeight: 300 }

describe('resolveTooltipPosition', () => {
  it('places the tooltip above and to the right of the cursor by default', () => {
    const position = resolveTooltipPosition({
      cursorX: 100,
      cursorY: 150,
      tooltipWidth: 80,
      tooltipHeight: 40,
      ...viewport,
    })

    expect(position).toEqual({ left: 112, top: 98 })
  })

  it('places the tooltip below the cursor when there is no room above', () => {
    const position = resolveTooltipPosition({
      cursorX: 100,
      cursorY: 10,
      tooltipWidth: 80,
      tooltipHeight: 40,
      ...viewport,
    })

    expect(position.top).toBe(22)
  })

  it('shifts the tooltip left when it would overflow the right edge', () => {
    const position = resolveTooltipPosition({
      cursorX: 360,
      cursorY: 150,
      tooltipWidth: 80,
      tooltipHeight: 40,
      ...viewport,
    })

    expect(position.left).toBe(268)
  })

  it('clamps the tooltip inside the viewport with custom padding', () => {
    const position = resolveTooltipPosition({
      cursorX: 0,
      cursorY: 150,
      tooltipWidth: 120,
      tooltipHeight: 40,
      ...viewport,
      offset: 12,
      padding: 16,
    })

    expect(position.left).toBe(16)
    expect(position.top).toBeGreaterThanOrEqual(16)
    expect(position.top + 40).toBeLessThanOrEqual(300 - 16)
  })
})

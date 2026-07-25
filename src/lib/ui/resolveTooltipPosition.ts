export type TooltipPosition = {
  left: number
  top: number
}

/**
 * Places a tooltip near the cursor, preferring above-right.
 * Flips below / left / clamps when it would leave the viewport.
 */
export function resolveTooltipPosition(args: {
  cursorX: number
  cursorY: number
  tooltipWidth: number
  tooltipHeight: number
  viewportWidth: number
  viewportHeight: number
  offset?: number
  padding?: number
}): TooltipPosition {
  const offset = args.offset ?? 12
  const padding = args.padding ?? 8

  let left = args.cursorX + offset
  let top = args.cursorY - args.tooltipHeight - offset

  if (top < padding) {
    top = args.cursorY + offset
  }

  if (top + args.tooltipHeight > args.viewportHeight - padding) {
    top = Math.max(padding, args.viewportHeight - args.tooltipHeight - padding)
  }

  if (left + args.tooltipWidth > args.viewportWidth - padding) {
    left = args.cursorX - args.tooltipWidth - offset
  }

  if (left < padding) {
    left = padding
  }

  if (left + args.tooltipWidth > args.viewportWidth - padding) {
    left = Math.max(padding, args.viewportWidth - args.tooltipWidth - padding)
  }

  return { left, top }
}

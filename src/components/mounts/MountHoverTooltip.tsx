import {
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { getMountTerrainBonusDescription } from '@/lib/mounts/getMountTerrainBonusDescription'
import { resolveTooltipPosition } from '@/lib/ui/resolveTooltipPosition'
import type { Mount } from '@/types/mounts/mount'

type MountHoverTooltipProps = {
  mount: Mount | undefined
  children: ReactNode
  className?: string
}

type TooltipState = {
  cursorX: number
  cursorY: number
}

export function MountHoverTooltip({ mount, children, className }: MountHoverTooltipProps) {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null)
  const [position, setPosition] = useState({ left: 0, top: 0 })
  const tooltipRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!tooltip || !tooltipRef.current) {
      return
    }

    const rect = tooltipRef.current.getBoundingClientRect()
    setPosition(
      resolveTooltipPosition({
        cursorX: tooltip.cursorX,
        cursorY: tooltip.cursorY,
        tooltipWidth: rect.width,
        tooltipHeight: rect.height,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
      }),
    )
  }, [tooltip])

  function handleMouseEnter(event: MouseEvent) {
    if (!mount) {
      return
    }

    setTooltip({
      cursorX: event.clientX,
      cursorY: event.clientY,
    })
  }

  function handleMouseMove(event: MouseEvent) {
    if (!tooltip) {
      return
    }

    setTooltip({
      cursorX: event.clientX,
      cursorY: event.clientY,
    })
  }

  function handleMouseLeave() {
    setTooltip(null)
  }

  return (
    <>
      <div
        className={className}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </div>

      {tooltip && mount
        ? createPortal(
            <div
              ref={tooltipRef}
              className="pointer-events-none fixed z-50 max-w-xs rounded-sm border border-stone-600 bg-stone-950/95 px-3 py-2 text-left shadow-lg"
              style={{ left: position.left, top: position.top }}
            >
              <p className="font-serif text-sm text-amber-50">{mount.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-stone-300">
                {getMountTerrainBonusDescription(mount)}
              </p>
            </div>,
            document.body,
          )
        : null}
    </>
  )
}

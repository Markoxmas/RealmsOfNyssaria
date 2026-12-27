import {
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { SkillTooltipPanel } from '@/components/skills/SkillTooltipPanel'
import { SkillTreeUpgradeTooltipPanel } from '@/components/skills/SkillTreeUpgradeTooltipPanel'
import { resolveTooltipPosition } from '@/lib/ui/resolveTooltipPosition'
import type { Skill } from '@/types/skills/skill'

type SkillHoverTooltipProps = {
  skill: Skill
  children: ReactNode
  className?: string
  requirementText?: string
  upgradeDescription?: string
}

type TooltipState = {
  cursorX: number
  cursorY: number
}

export function SkillHoverTooltip({
  skill,
  children,
  className,
  requirementText,
  upgradeDescription,
}: SkillHoverTooltipProps) {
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
    setTooltip({ cursorX: event.clientX, cursorY: event.clientY })
  }

  function handleMouseMove(event: MouseEvent) {
    setTooltip({ cursorX: event.clientX, cursorY: event.clientY })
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

      {tooltip
        ? createPortal(
            <div
              ref={tooltipRef}
              role="tooltip"
              className="pointer-events-none fixed z-[100] w-56 rounded-sm border border-amber-800/50 bg-stone-950/95 px-3 py-2 shadow-lg"
              style={{ left: position.left, top: position.top }}
            >
              {upgradeDescription ? (
                <SkillTreeUpgradeTooltipPanel
                  skillName={skill.name}
                  description={upgradeDescription}
                  requirementText={requirementText}
                />
              ) : (
                <SkillTooltipPanel skill={skill} requirementText={requirementText} />
              )}
            </div>,
            document.body,
          )
        : null}
    </>
  )
}
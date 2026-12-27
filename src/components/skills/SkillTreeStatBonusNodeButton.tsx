import {
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react'
import { createPortal } from 'react-dom'
import { SkillTreeStatBonusTooltipPanel } from '@/components/skills/SkillTreeStatBonusTooltipPanel'
import { skillIconUrl } from '@/lib/skills/skillIconUrl'
import { resolveTooltipPosition } from '@/lib/ui/resolveTooltipPosition'
import type { CharacterStatBonus } from '@/types/character/characterStatBonus'

type SkillTreeStatBonusNodeButtonProps = {
  name: string
  icon: string
  description: string
  rank: number
  maxRanks: number
  learned: boolean
  available: boolean
  statBonuses: CharacterStatBonus[]
  requirementText?: string
  onLearn: () => void
}

type TooltipState = {
  cursorX: number
  cursorY: number
}

export function SkillTreeStatBonusNodeButton({
  name,
  icon,
  description,
  rank,
  maxRanks,
  learned,
  available,
  statBonuses,
  requirementText,
  onLearn,
}: SkillTreeStatBonusNodeButtonProps) {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null)
  const [position, setPosition] = useState({ left: 0, top: 0 })
  const tooltipRef = useRef<HTMLDivElement>(null)
  const stateClass = learned
    ? 'border-amber-500/80 bg-stone-900 ring-1 ring-amber-600/50'
    : 'border-stone-700/70 bg-stone-950/70 opacity-45 grayscale'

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
        className="inline-flex"
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="relative size-14">
          <button
            type="button"
            onClick={onLearn}
            disabled={!available}
            aria-label={
              learned
                ? `${name} rank ${rank} of ${maxRanks}`
                : available
                  ? `Learn ${name}`
                  : `${name} locked`
            }
            className={`flex size-14 items-center justify-center rounded-sm border transition-colors ${stateClass} ${
              available ? 'cursor-pointer' : 'cursor-default'
            }`}
          >
            <img
              src={skillIconUrl(icon)}
              alt=""
              className="size-12 object-contain pointer-events-none"
              draggable={false}
            />
          </button>
          <span className="pointer-events-none absolute right-0.5 bottom-0.5 min-w-3.5 rounded-sm bg-stone-950/90 px-0.5 text-center text-[10px] leading-3 tabular-nums text-amber-100">
            {rank}
          </span>
        </div>
      </div>

      {tooltip
        ? createPortal(
            <div
              ref={tooltipRef}
              role="tooltip"
              className="pointer-events-none fixed z-[100] w-56 rounded-sm border border-amber-800/50 bg-stone-950/95 px-3 py-2 shadow-lg"
              style={{ left: position.left, top: position.top }}
            >
              <SkillTreeStatBonusTooltipPanel
                name={name}
                description={description}
                rank={rank}
                maxRanks={maxRanks}
                statBonuses={statBonuses}
                requirementText={requirementText}
              />
            </div>,
            document.body,
          )
        : null}
    </>
  )
}

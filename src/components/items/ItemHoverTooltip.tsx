import {
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { useAppSelector } from '@/app/hooks'
import { defaultItemsById } from '@/config/default/loaders/items'
import { EquipmentTooltip } from '@/components/items/EquipmentTooltip'
import { selectCharacter } from '@/features/character/characterSlice'
import { getEquipmentTooltipContent } from '@/lib/items/getEquipmentTooltipContent'
import { resolveTooltipPosition } from '@/lib/ui/resolveTooltipPosition'
import type { EquipmentTooltipContent } from '@/types/items/equipmentTooltipContent'
import type { EquipmentTooltipEquipCompareContext } from '@/types/items/equipmentTooltipContext'
import type { Item } from '@/types/items/item'

type ItemHoverTooltipProps = {
  item: Item | undefined
  children: ReactNode
  className?: string
  equipCompare?: EquipmentTooltipEquipCompareContext
}

type TooltipState = {
  content: EquipmentTooltipContent
  cursorX: number
  cursorY: number
}

export function ItemHoverTooltip({ item, children, className, equipCompare }: ItemHoverTooltipProps) {
  const character = useAppSelector(selectCharacter)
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
    if (!item) {
      return
    }

    const content = getEquipmentTooltipContent(item, {
      classId: character.classId,
      level: character.level,
      itemsById: defaultItemsById,
      equipCompare,
    })
    if (!content) {
      return
    }

    setTooltip({
      content,
      cursorX: event.clientX,
      cursorY: event.clientY,
    })
  }

  function handleMouseMove(event: MouseEvent) {
    if (!tooltip) {
      return
    }

    setTooltip((current) =>
      current
        ? {
            ...current,
            cursorX: event.clientX,
            cursorY: event.clientY,
          }
        : null,
    )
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
            <EquipmentTooltip
              content={tooltip.content}
              left={position.left}
              top={position.top}
              tooltipRef={tooltipRef}
            />,
            document.body,
          )
        : null}
    </>
  )
}

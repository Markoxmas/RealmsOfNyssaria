import { useState } from 'react'
import type { ReactNode } from 'react'

type QuestSectionAccordionProps = {
  title: string
  count: number
  children: ReactNode
}

export function QuestSectionAccordion({ title, count, children }: QuestSectionAccordionProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="overflow-hidden rounded-sm border border-stone-700/70 bg-stone-950/40">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-stone-900/50"
      >
        <span className="font-serif text-lg text-amber-50">
          {title} ({count})
        </span>
        <span aria-hidden className="text-stone-400">
          {open ? '−' : '+'}
        </span>
      </button>

      {open ? <div className="border-t border-stone-700/60 px-4 py-4">{children}</div> : null}
    </div>
  )
}

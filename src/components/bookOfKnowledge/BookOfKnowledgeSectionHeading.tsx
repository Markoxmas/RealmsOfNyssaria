import type { ReactNode } from 'react'

type BookOfKnowledgeSectionHeadingProps = {
  title: string
  children: ReactNode
}

export function BookOfKnowledgeSectionHeading({ title, children }: BookOfKnowledgeSectionHeadingProps) {
  return (
    <div className="mt-3 first:mt-0">
      <h4 className="text-xs font-medium uppercase tracking-wide text-stone-500">{title}</h4>
      <div className="mt-1.5">{children}</div>
    </div>
  )
}

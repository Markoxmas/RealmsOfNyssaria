import type { ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'

type BookOfKnowledgeDetailViewProps = {
  title: string
  subtitle?: string
  children: ReactNode
}

export function BookOfKnowledgeDetailView({
  title,
  subtitle,
  children,
}: BookOfKnowledgeDetailViewProps) {
  const [, setSearchParams] = useSearchParams()

  function handleBack() {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current)
        next.delete('entry')
        return next
      },
      { replace: true },
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <button
        type="button"
        onClick={handleBack}
        className="w-fit text-sm text-stone-400 transition-colors hover:text-amber-100"
      >
        ← Back to list
      </button>

      <div>
        <h2 className="font-serif text-2xl text-amber-50">{title}</h2>
        {subtitle ? <p className="mt-1 text-sm text-stone-400">{subtitle}</p> : null}
      </div>

      <div className="text-sm text-stone-200">{children}</div>
    </div>
  )
}

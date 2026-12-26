type QuestPagePagerProps = {
  pageIndex: number
  pageCount: number
  onPrevious: () => void
  onNext: () => void
}

export function QuestPagePager({
  pageIndex,
  pageCount,
  onPrevious,
  onNext,
}: QuestPagePagerProps) {
  if (pageCount <= 1) {
    return null
  }

  const atFirst = pageIndex <= 0
  const atLast = pageIndex >= pageCount - 1

  return (
    <nav
      aria-label="Quest pages"
      className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-stone-700/50 bg-stone-900/40 px-3 py-2"
    >
      <button
        type="button"
        disabled={atFirst}
        onClick={onPrevious}
        className="text-sm text-amber-200/90 transition-colors hover:text-amber-50 disabled:cursor-not-allowed disabled:text-stone-600"
      >
        ← Back
      </button>
      <span className="text-xs tracking-wide text-stone-500 uppercase">
        Page {pageIndex + 1} of {pageCount}
      </span>
      <button
        type="button"
        disabled={atLast}
        onClick={onNext}
        className="text-sm text-amber-200/90 transition-colors hover:text-amber-50 disabled:cursor-not-allowed disabled:text-stone-600"
      >
        Next →
      </button>
    </nav>
  )
}
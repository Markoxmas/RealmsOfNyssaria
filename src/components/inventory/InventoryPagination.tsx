type InventoryPaginationProps = {
  pageIndex: number
  pageCount: number
  onPageChange: (pageIndex: number) => void
}

export function InventoryPagination({
  pageIndex,
  pageCount,
  onPageChange,
}: InventoryPaginationProps) {
  const canGoPrevious = pageIndex > 0
  const canGoNext = pageIndex < pageCount - 1

  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <button
        type="button"
        disabled={!canGoPrevious}
        onClick={() => onPageChange(pageIndex - 1)}
        className="rounded-sm border border-stone-600 bg-stone-900 px-3 py-1.5 text-stone-200 transition-colors hover:border-amber-600/70 hover:text-amber-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Previous
      </button>

      <span className="text-stone-400">
        Page {pageIndex + 1} / {pageCount}
      </span>

      <button
        type="button"
        disabled={!canGoNext}
        onClick={() => onPageChange(pageIndex + 1)}
        className="rounded-sm border border-stone-600 bg-stone-900 px-3 py-1.5 text-stone-200 transition-colors hover:border-amber-600/70 hover:text-amber-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
      </button>
    </div>
  )
}

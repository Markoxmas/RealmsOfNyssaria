type ShopForceRefreshButtonProps = {
  onRefresh: () => void
}

export function ShopForceRefreshButton({ onRefresh }: ShopForceRefreshButtonProps) {
  return (
    <button
      type="button"
      onClick={onRefresh}
      className="rounded-sm border border-amber-700/70 bg-amber-950/40 px-3 py-2 text-sm text-amber-100 transition-colors hover:bg-amber-900/50"
    >
      Force refresh shop
    </button>
  )
}

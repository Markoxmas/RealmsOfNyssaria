type ShopBuyButtonProps = {
  disabled: boolean
  onBuy: () => void
}

export function ShopBuyButton({ disabled, onBuy }: ShopBuyButtonProps) {
  return (
    <button
      type="button"
      onClick={onBuy}
      disabled={disabled}
      className="rounded-sm border border-amber-700/70 bg-amber-950/40 px-3 py-2 text-sm text-amber-100 transition-colors hover:bg-amber-900/50 disabled:cursor-not-allowed disabled:border-stone-700 disabled:bg-stone-900/40 disabled:text-stone-500"
    >
      Buy
    </button>
  )
}

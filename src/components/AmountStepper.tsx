import { useState } from 'react'

type AmountStepperProps = {
  value: number
  onChange: (amount: number) => void
  min?: number
  max?: number
}

function parseAmount(raw: string, min: number, max: number | undefined): number {
  if (raw.trim() === '') {
    return min
  }

  const next = Number(raw)
  if (!Number.isFinite(next) || next < min) {
    return min
  }

  const floored = Math.floor(next)
  if (max !== undefined) {
    return Math.min(max, floored)
  }

  return floored
}

export function AmountStepper({ value, onChange, min = 0, max }: AmountStepperProps) {
  const [draft, setDraft] = useState<string | null>(null)
  const displayValue = draft !== null ? draft : String(value)
  const atMax = max !== undefined && value >= max

  function commitDraft(raw: string) {
    onChange(parseAmount(raw, min, max))
    setDraft(null)
  }

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        aria-label="Decrease amount"
        disabled={value <= min}
        onClick={() => {
          setDraft(null)
          onChange(Math.max(min, value - 1))
        }}
        className="flex size-8 items-center justify-center rounded-sm border border-stone-600 bg-stone-900 text-stone-200 transition-colors hover:border-amber-600/70 hover:text-amber-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        −
      </button>

      <input
        type="text"
        inputMode="numeric"
        aria-label="Amount"
        value={displayValue}
        onFocus={() => setDraft('')}
        onChange={(event) => {
          const raw = event.target.value
          if (raw !== '' && !/^\d+$/.test(raw)) {
            return
          }

          setDraft(raw)
          if (raw !== '') {
            onChange(parseAmount(raw, min, max))
          }
        }}
        onBlur={() => {
          commitDraft(draft ?? String(value))
        }}
        className="w-16 rounded-sm border border-stone-600 bg-stone-900 px-2 py-1.5 text-center text-stone-100 outline-none focus:border-amber-600/70"
      />

      <button
        type="button"
        aria-label="Increase amount"
        disabled={atMax}
        onClick={() => {
          setDraft(null)
          const next = value + 1
          onChange(max !== undefined ? Math.min(max, next) : next)
        }}
        className="flex size-8 items-center justify-center rounded-sm border border-stone-600 bg-stone-900 text-stone-200 transition-colors hover:border-amber-600/70 hover:text-amber-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        +
      </button>
    </div>
  )
}

type ProfessionLockedItemRowProps = {
  level: number
}

/** Hides the item identity until the profession level unlocks it. */
export function ProfessionLockedItemRow({ level }: ProfessionLockedItemRowProps) {
  return (
    <div className="rounded-sm border border-red-700 bg-red-950/20 px-3 py-2">
      <p className="text-sm text-red-500">Available at level {level}</p>
    </div>
  )
}

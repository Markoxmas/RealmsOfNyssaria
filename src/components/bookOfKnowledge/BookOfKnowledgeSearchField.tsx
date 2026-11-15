type BookOfKnowledgeSearchFieldProps = {
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
}

export function BookOfKnowledgeSearchField({
  label,
  placeholder,
  value,
  onChange,
}: BookOfKnowledgeSearchFieldProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-stone-500">{label}</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-sm border border-stone-700/70 bg-stone-950/60 px-3 py-2 text-sm text-stone-100 placeholder:text-stone-600 focus:border-amber-800/80 focus:outline-none focus:ring-1 focus:ring-amber-800/50"
      />
    </label>
  )
}

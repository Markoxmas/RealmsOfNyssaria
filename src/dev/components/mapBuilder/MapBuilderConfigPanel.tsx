import { useState } from 'react'

type MapBuilderConfigPanelProps = {
  yamlText: string
  onClose: () => void
}

export function MapBuilderConfigPanel({ yamlText, onClose }: MapBuilderConfigPanelProps) {
  const [copyLabel, setCopyLabel] = useState('Copy')

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(yamlText)
      setCopyLabel('Copied')
      window.setTimeout(() => setCopyLabel('Copy'), 1500)
    } catch {
      setCopyLabel('Copy failed')
      window.setTimeout(() => setCopyLabel('Copy'), 2000)
    }
  }

  return (
    <div className="flex min-h-0 flex-col gap-2 rounded border border-stone-700/70 bg-stone-950/40 p-3">
      <div className="flex shrink-0 items-center justify-between gap-2">
        <h2 className="text-sm font-medium text-amber-100/90">Map part YAML</h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="rounded border border-amber-800/70 bg-amber-950/50 px-3 py-1 text-sm text-amber-100 hover:border-amber-600/80 hover:bg-amber-900/50"
          >
            {copyLabel}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-stone-600 bg-stone-900 px-3 py-1 text-sm text-stone-200 hover:border-amber-700/60 hover:bg-stone-800"
          >
            Close
          </button>
        </div>
      </div>
      <textarea
        readOnly
        value={yamlText}
        className="min-h-48 flex-1 resize-y rounded border border-stone-700 bg-stone-900/80 p-3 font-mono text-xs leading-relaxed text-stone-200 outline-none"
      />
      <p className="shrink-0 text-xs text-stone-500">
        Paste into <code className="text-stone-400">src/config/default/yaml/mapParts/&lt;id&gt;.yaml</code>
      </p>
    </div>
  )
}

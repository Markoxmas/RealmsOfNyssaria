import { useEffect } from 'react'

type TaskCancelConfirmModalProps = {
  taskLabel: string
  onConfirm: () => void
  onDismiss: () => void
}

export function TaskCancelConfirmModal({
  taskLabel,
  onConfirm,
  onDismiss,
}: TaskCancelConfirmModalProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onDismiss()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onDismiss])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 px-4"
      role="presentation"
      onClick={onDismiss}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-cancel-title"
        className="w-full max-w-sm rounded-sm border border-stone-700/70 bg-stone-900 px-5 py-5 shadow-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="task-cancel-title" className="font-serif text-xl text-amber-50">
          Cancel task?
        </h2>
        <p className="mt-2 text-sm text-stone-300">
          {taskLabel} will be removed from the queue. Work still in progress on the current step is
          lost; anything already finished is kept.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-sm border border-red-800/60 bg-red-950/50 px-4 py-2 text-sm text-red-100 transition-colors hover:bg-red-900/50"
          >
            Cancel task
          </button>
          <button
            type="button"
            onClick={onDismiss}
            className="rounded-sm border border-stone-600/60 bg-stone-800/40 px-4 py-2 text-sm text-stone-200 transition-colors hover:bg-stone-700/50"
          >
            Keep task
          </button>
        </div>
      </div>
    </div>
  )
}
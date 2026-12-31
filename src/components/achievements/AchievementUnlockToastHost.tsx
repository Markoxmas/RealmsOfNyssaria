import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import {
  achievementUnlockToastDismissed,
  selectPendingAchievementUnlockToasts,
} from '@/features/achievements/achievementsSlice'
import type { AchievementUnlockToast } from '@/types/achievements/achievementUnlockToast'

const fadeDurationMs = 400
const visibleDurationMs = 3_000

export function AchievementUnlockToastHost() {
  const pendingToasts = useAppSelector(selectPendingAchievementUnlockToasts)
  const activeToast: AchievementUnlockToast | undefined = pendingToasts[0]

  return activeToast ? <AchievementUnlockToast key={activeToast.toastId} toast={activeToast} /> : null
}

type AchievementUnlockToastProps = {
  toast: AchievementUnlockToast
}

function AchievementUnlockToast({ toast }: AchievementUnlockToastProps) {
  const dispatch = useAppDispatch()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const showFrame = window.requestAnimationFrame(() => {
      setIsVisible(true)
    })

    const fadeOutTimer = window.setTimeout(() => {
      setIsVisible(false)
    }, fadeDurationMs + visibleDurationMs)

    const finishTimer = window.setTimeout(() => {
      dispatch(achievementUnlockToastDismissed({ toastId: toast.toastId }))
    }, fadeDurationMs + visibleDurationMs + fadeDurationMs)

    return () => {
      window.cancelAnimationFrame(showFrame)
      window.clearTimeout(fadeOutTimer)
      window.clearTimeout(finishTimer)
    }
  }, [dispatch, toast.toastId])

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4"
      role="status"
      aria-live="polite"
    >
      <div
        className={`max-w-md rounded-sm border border-amber-600/70 bg-stone-950/95 px-4 py-3 shadow-lg shadow-black/40 transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <p className="text-xs font-medium uppercase tracking-wide text-amber-400/90">
          Achievement unlocked
        </p>
        <p className="mt-1 font-serif text-base text-amber-50">{toast.achievementName}</p>
      </div>
    </div>
  )
}
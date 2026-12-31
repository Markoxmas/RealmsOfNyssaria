import { useEffect } from 'react'
import { useAppDispatch } from '@/app/hooks'
import { flushPetCollectProgressToNow } from '@/features/pets/flushPetCollectProgressToNow'

/** Advances pet gather timers and pending loot while the app is open. */
export function PetCollectProgressSync() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    let frameId = 0

    function tick() {
      dispatch(flushPetCollectProgressToNow(Date.now()))
      frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)
    return () => {
      window.cancelAnimationFrame(frameId)
    }
  }, [dispatch])

  return null
}
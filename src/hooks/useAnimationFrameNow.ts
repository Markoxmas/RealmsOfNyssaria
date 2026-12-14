import { useEffect, useState } from 'react'

export function useAnimationFrameNow(): number {
  const [nowMs, setNowMs] = useState(() => Date.now())

  useEffect(() => {
    let frameId = 0

    function tick() {
      setNowMs(Date.now())
      frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frameId)
    }
  }, [])

  return nowMs
}
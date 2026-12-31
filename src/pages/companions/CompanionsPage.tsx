import { useEffect, useState } from 'react'
import { PetCompanionActivityBar } from '@/components/pets/PetCompanionActivityBar'
import { CompanionsPageTabBar } from '@/components/companions/CompanionsPageTabBar'
import { MountsTabPanel } from '@/pages/companions/MountsTabPanel'
import { PetsTabPanel } from '@/pages/companions/PetsTabPanel'
import type { CompanionsPageTabId } from '@/types/companions/companionsPageTabId'

export function CompanionsPage() {
  const [activeTab, setActiveTab] = useState<CompanionsPageTabId>('pets')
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

  return (
    <section className="mx-auto flex w-full max-w-4xl flex-col gap-5">
      <div>
        <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Companions</h1>
        <p className="mt-1 text-sm text-stone-400">
          Assign pets to active slots and review mounts for world travel.
        </p>
      </div>

      <CompanionsPageTabBar activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === 'pets' ? <PetCompanionActivityBar nowMs={nowMs} /> : null}

      <div role="tabpanel">
        {activeTab === 'pets' ? <PetsTabPanel /> : null}
        {activeTab === 'mounts' ? <MountsTabPanel /> : null}
      </div>
    </section>
  )
}
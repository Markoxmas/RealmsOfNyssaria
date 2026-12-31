import { Outlet } from 'react-router-dom'
import { MainNav } from './MainNav'
import { BattleCharacterSync } from '@/components/tasks/BattleCharacterSync'
import { CraftLootSync } from '@/components/tasks/CraftLootSync'
import { PetCollectProgressSync } from '@/components/pets/PetCollectProgressSync'
import { AchievementUnlockToastHost } from '@/components/achievements/AchievementUnlockToastHost'
import { GatherLootSync } from '@/components/tasks/GatherLootSync'

export function AppShell() {
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-[radial-gradient(ellipse_at_top,_#2a3328_0%,_#141816_45%,_#0c0e0d_100%)] text-stone-100">
      <PetCollectProgressSync />
      <GatherLootSync />
      <CraftLootSync />
      <BattleCharacterSync />
      <AchievementUnlockToastHost />
      <div className="mx-auto flex min-h-0 w-full max-w-7xl flex-1">
        <aside className="hidden w-56 shrink-0 flex-col border-r border-stone-700/60 bg-stone-950/35 md:flex">
          <div className="shrink-0 border-b border-stone-700/60 px-4 py-4 font-serif text-lg tracking-wide text-amber-100/95">
            Realms of Nyssaria
          </div>
          <MainNav variant="sidebar" />
        </aside>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <header className="shrink-0 border-b border-stone-700/60 bg-stone-950/40 px-4 py-3 md:hidden">
            <div className="font-serif text-base tracking-wide text-amber-100/95">
              Realms of Nyssaria
            </div>
          </header>

          <main className="scrollbar-hidden flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-4 py-4 pb-24 md:px-8 md:pb-6">
            <Outlet />
          </main>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-10 md:hidden">
        <MainNav variant="bottom" />
      </div>
    </div>
  )
}

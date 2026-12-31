import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from '@/components/AppShell'
import { devFeaturesEnabled } from '@/app/devFeaturesEnabled'
import { MapBuilderPage } from '@/dev/pages/MapBuilderPage'
import { AchievementsPage } from '@/pages/achievements/AchievementsPage'
import { BookOfKnowledgePage } from '@/pages/BookOfKnowledgePage'
import { CharacterPage } from '@/pages/CharacterPage'
import { InventoryPage } from '@/pages/InventoryPage'
import { UpgradePage } from '@/pages/UpgradePage'
import { MapPage } from '@/pages/map/MapPage'
import { CompanionsPage } from '@/pages/companions/CompanionsPage'
import { BattlePage } from '@/pages/tasks/BattlePage'
import { ShopPage } from '@/pages/map/ShopPage'
import { PlaceTasksPage } from '@/pages/tasks/PlaceTasksPage'
import { ProfessionsPage } from '@/pages/professions/ProfessionsPage'
import { QuestPage } from '@/pages/quests/QuestPage'
import { QuestsPage } from '@/pages/quests/QuestsPage'
import { SettingsPage } from '@/pages/SettingsPage'
import { SkillsPage } from '@/pages/skills/SkillsPage'
import { TasksPage } from '@/pages/tasks/TasksPage'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<Navigate to="/character" replace />} />
          <Route path="character" element={<CharacterPage />} />
          <Route path="skills" element={<SkillsPage />} />
          <Route path="tasks" element={<TasksPage />} />
          <Route path="tasks/:taskId/battle" element={<BattlePage />} />
          <Route path="map" element={<MapPage />} />
          <Route path="companions" element={<CompanionsPage />} />
          <Route path="mounts" element={<Navigate to="/companions" replace />} />
          <Route path="map/:partId/place/:row/:col" element={<PlaceTasksPage />} />
          <Route path="map/:partId/place/:row/:col/shop" element={<ShopPage />} />
          <Route path="inventory" element={<InventoryPage />} />
          <Route path="upgrade" element={<UpgradePage />} />
          <Route path="professions" element={<ProfessionsPage />} />
          <Route path="quests" element={<QuestsPage />} />
          <Route path="quests/:questId" element={<QuestPage />} />
          <Route path="achievements" element={<AchievementsPage />} />
          <Route path="book-of-knowledge" element={<BookOfKnowledgePage />} />
          <Route path="settings" element={<SettingsPage />} />
          {devFeaturesEnabled ? (
            <Route path="dev/map-builder" element={<MapBuilderPage />} />
          ) : null}
          <Route path="*" element={<Navigate to="/character" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

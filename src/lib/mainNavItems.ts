import { devFeaturesEnabled } from '@/app/devFeaturesEnabled'

const coreNavItems = [
  { to: '/character', label: 'Character', shortLabel: 'Char' },
  { to: '/skills', label: 'Skills', shortLabel: 'Skill' },
  { to: '/tasks', label: 'Tasks', shortLabel: 'Tasks' },
  { to: '/map', label: 'Map', shortLabel: 'Map' },
  { to: '/companions', label: 'Companions', shortLabel: 'Comp.' },
  { to: '/inventory', label: 'Inventory', shortLabel: 'Inv' },
  { to: '/upgrade', label: 'Upgrade', shortLabel: 'Upgr' },
  { to: '/professions', label: 'Professions', shortLabel: 'Prof' },
  { to: '/quests', label: 'Quests', shortLabel: 'Quests' },
  { to: '/achievements', label: 'Achievements', shortLabel: 'Achv.' },
  { to: '/book-of-knowledge', label: 'Book of Knowledge', shortLabel: 'Book' },
  { to: '/settings', label: 'Settings', shortLabel: 'Set' },
] as const

const devNavItems = [
  { to: '/dev/map-builder', label: 'Map Builder', shortLabel: 'Build' },
] as const

export const mainNavItems = [
  ...coreNavItems,
  ...(devFeaturesEnabled ? devNavItems : []),
]

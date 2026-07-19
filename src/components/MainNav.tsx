import { mainNavItems } from '@/lib/mainNavItems'
import { NavLinkItem } from './NavLinkItem'

type MainNavProps = {
  variant: 'sidebar' | 'bottom'
}

export function MainNav({ variant }: MainNavProps) {
  if (variant === 'sidebar') {
    return (
      <nav aria-label="Main" className="flex flex-col gap-1 p-3">
        {mainNavItems.map((item) => (
          <NavLinkItem
            key={item.to}
            to={item.to}
            label={item.label}
            shortLabel={item.shortLabel}
            variant="sidebar"
          />
        ))}
      </nav>
    )
  }

  return (
    <nav
      aria-label="Main"
      className="flex overflow-x-auto overscroll-x-contain border-t border-stone-700/70 bg-stone-950/95 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {mainNavItems.map((item) => (
        <NavLinkItem
          key={item.to}
          to={item.to}
          label={item.label}
          shortLabel={item.shortLabel}
          variant="bottom"
        />
      ))}
    </nav>
  )
}

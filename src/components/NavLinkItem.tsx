import { NavLink } from 'react-router-dom'

type NavLinkItemProps = {
  to: string
  label: string
  shortLabel: string
  variant: 'sidebar' | 'bottom'
}

export function NavLinkItem({ to, label, shortLabel, variant }: NavLinkItemProps) {
  if (variant === 'sidebar') {
    return (
      <NavLink
        to={to}
        className={({ isActive }) =>
          [
            'block rounded-sm px-3 py-2 text-sm transition-colors',
            isActive
              ? 'bg-amber-900/35 text-amber-100'
              : 'text-stone-300 hover:bg-stone-800/70 hover:text-stone-100',
          ].join(' ')
        }
      >
        {label}
      </NavLink>
    )
  }

  return (
    <NavLink
      to={to}
      aria-label={label}
      className={({ isActive }) =>
        [
          'flex min-w-[4.5rem] flex-col items-center justify-center gap-1 px-2 py-2 text-[0.7rem] transition-colors',
          isActive ? 'text-amber-100' : 'text-stone-400 hover:text-stone-200',
        ].join(' ')
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={[
              'h-1 w-1 rounded-full',
              isActive ? 'bg-amber-400' : 'bg-transparent',
            ].join(' ')}
            aria-hidden
          />
          <span className="max-w-[4.5rem] truncate text-center leading-tight">{shortLabel}</span>
        </>
      )}
    </NavLink>
  )
}

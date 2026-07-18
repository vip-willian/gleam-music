import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { ROUTES, SIDEBAR_COLLAPSED_W, SIDEBAR_W } from '@shared/constants'
import type { AppRoute } from '@shared/types'
import { Logo } from '../brand/Logo'
import { useUiStore } from '@/stores/uiStore'
import { useMediaQuery } from '@/hooks/useMediaQuery'

type NavItem = {
  route: AppRoute
  path: string
  label: string
  icon: ReactNode
}

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

const NAV_ITEMS: NavItem[] = [
  {
    route: 'library',
    path: ROUTES.library,
    label: '拾光柜',
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="9" y1="3" x2="9" y2="21" />
        <line x1="15" y1="3" x2="15" y2="21" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="3" y1="15" x2="21" y2="15" />
      </svg>
    ),
  },
  {
    route: 'search',
    path: ROUTES.search,
    label: '追光',
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    route: 'playlists',
    path: ROUTES.playlists,
    label: '光集',
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
  },
  {
    route: 'daily',
    path: ROUTES.daily,
    label: '晨光',
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
]

const SETTINGS_ITEM: NavItem = {
  route: 'settings',
  path: ROUTES.settings,
  label: '设置',
  icon: (
    <svg viewBox="0 0 24 24" {...stroke}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v2" />
      <path d="M12 21v2" />
      <path d="M4.22 4.22l1.42 1.42" />
      <path d="M18.36 18.36l1.42 1.42" />
      <path d="M1 12h2" />
      <path d="M21 12h2" />
      <path d="M4.22 19.78l1.42-1.42" />
      <path d="M18.36 5.64l1.42-1.42" />
    </svg>
  ),
}

function NavRow({ item, iconOnly }: { item: NavItem; iconOnly: boolean }) {
  const setActiveRoute = useUiStore((s) => s.setActiveRoute)

  return (
    <NavLink
      to={item.path}
      end={item.path === ROUTES.library}
      onClick={() => setActiveRoute(item.route)}
      className={({ isActive }) =>
        [
          'mx-2.5 flex items-center gap-3 rounded-[10px] px-3.5 py-2.5 text-[13.5px] transition-colors',
          iconOnly ? 'justify-center px-3' : '',
          isActive
            ? 'bg-[rgba(245,166,35,0.12)] text-gleam-gold'
            : 'text-gleam-muted hover:bg-white/[0.04] hover:text-gleam-text',
        ].join(' ')
      }
    >
      <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center [&_svg]:h-full [&_svg]:w-full">
        {item.icon}
      </span>
      {!iconOnly ? <span>{item.label}</span> : null}
    </NavLink>
  )
}

export function Sidebar() {
  const sidebarCollapsed = useUiStore((s) => s.sidebarCollapsed)
  const narrowMode = useUiStore((s) => s.narrowMode)
  const toggleSidebar = useUiStore((s) => s.toggleSidebar)
  const isMid = useMediaQuery('(max-width: 1100px)')

  const iconOnly = sidebarCollapsed || narrowMode
  const width = iconOnly ? SIDEBAR_COLLAPSED_W : isMid ? 180 : SIDEBAR_W

  return (
    <nav
      className="flex shrink-0 flex-col border-r border-white/[0.04] bg-[rgba(26,26,26,0.85)] py-3.5 backdrop-blur-[16px] transition-[width,min-width] duration-200"
      style={{ width, minWidth: width }}
    >
      <div
        className={`mb-3 flex items-center gap-3 border-b border-white/[0.04] pb-4 ${
          iconOnly ? 'justify-center px-2.5' : 'px-[18px]'
        }`}
      >
        <Logo size={38} />
        {!iconOnly ? (
          <div className="min-w-0 leading-tight">
            <div className="truncate text-[17px] font-bold text-gleam-text">
              拾光 · <span className="text-gleam-gold">Gleam</span>
            </div>
            <small className="block truncate text-[10px] tracking-[1px] text-gleam-dim">
              拾起每一刻发光的旋律
            </small>
          </div>
        ) : null}
      </div>

      {NAV_ITEMS.map((item) => (
        <NavRow key={item.route} item={item} iconOnly={iconOnly} />
      ))}

      <div className="mx-[18px] my-1.5 h-px bg-white/[0.04]" />

      <NavRow item={SETTINGS_ITEM} iconOnly={iconOnly} />

      <div className="mt-auto border-t border-white/[0.04] pt-2">
        <button
          type="button"
          onClick={toggleSidebar}
          className={`w-full px-[18px] py-1.5 text-left text-xs text-gleam-faint hover:text-gleam-muted ${
            iconOnly ? 'text-center' : ''
          }`}
        >
          {iconOnly ? '▶' : '◀ 收起'}
        </button>
      </div>
    </nav>
  )
}

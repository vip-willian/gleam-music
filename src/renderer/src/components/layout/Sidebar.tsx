import { NavLink } from 'react-router-dom'
import { ROUTES, SIDEBAR_COLLAPSED_W, SIDEBAR_W } from '@shared/constants'
import type { AppRoute } from '@shared/types'
import { Logo } from '../brand/Logo'
import {
  IconChevronLeft,
  IconChevronRight,
  IconClock,
  IconLibrary,
  IconMusic,
  IconSearch,
  IconSettings,
} from '../ui/Icons'
import { useUiStore } from '@/stores/uiStore'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import type { ReactNode } from 'react'

type NavItem = {
  route: AppRoute
  path: string
  label: string
  icon: ReactNode
}

const NAV_ITEMS: NavItem[] = [
  { route: 'library', path: ROUTES.library, label: '拾光柜', icon: <IconLibrary /> },
  { route: 'search', path: ROUTES.search, label: '追光', icon: <IconSearch /> },
  { route: 'playlists', path: ROUTES.playlists, label: '光集', icon: <IconMusic /> },
  { route: 'daily', path: ROUTES.daily, label: '晨光', icon: <IconClock /> },
]

const SETTINGS_ITEM: NavItem = {
  route: 'settings',
  path: ROUTES.settings,
  label: '设置',
  icon: <IconSettings />,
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
          'mx-2 flex items-center gap-3 rounded-lg px-[18px] py-2.5 text-sm font-medium transition-colors',
          iconOnly ? 'justify-center px-3' : '',
          isActive
            ? 'bg-[rgba(245,166,35,0.12)] text-gleam-gold'
            : 'text-gleam-muted hover:bg-white/[0.04] hover:text-gleam-text',
        ].join(' ')
      }
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center">{item.icon}</span>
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
        className={`mb-2.5 flex items-center gap-3 border-b border-white/[0.04] pb-3.5 ${
          iconOnly ? 'justify-center px-2.5' : 'px-[18px]'
        }`}
      >
        <Logo size={36} />
        {!iconOnly ? (
          <div className="min-w-0 leading-tight">
            <div className="truncate text-base font-bold text-gleam-text">
              拾光 · <span className="text-gleam-gold">Gleam</span>
            </div>
            <small className="mt-px block truncate text-[9px] tracking-[0.6px] text-gleam-dim">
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
          className={`flex w-full items-center gap-1.5 px-[18px] py-1.5 text-xs text-gleam-faint hover:text-gleam-muted ${
            iconOnly ? 'justify-center' : ''
          }`}
        >
          {iconOnly ? <IconChevronRight size={12} /> : <IconChevronLeft size={12} />}
          {!iconOnly ? '收起' : null}
        </button>
      </div>
    </nav>
  )
}

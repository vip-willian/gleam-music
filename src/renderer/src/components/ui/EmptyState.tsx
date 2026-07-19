import type { ReactNode } from 'react'

type EmptyStateProps = {
  title?: string
  description?: string
  icon?: ReactNode
  action?: ReactNode
  className?: string
}

export function EmptyState({
  title = '暂无内容',
  description,
  icon,
  action,
  className = '',
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center px-6 py-12 text-center ${className}`}
    >
      {icon ? <div className="mb-3 text-2xl text-gleam-faint">{icon}</div> : null}
      <p className="text-sm font-medium text-gleam-muted">{title}</p>
      {description ? <p className="mt-1 max-w-sm text-[13px] text-gleam-dim">{description}</p> : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  )
}

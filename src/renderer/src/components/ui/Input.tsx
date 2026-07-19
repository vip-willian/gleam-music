import type { InputHTMLAttributes, ReactNode } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  icon?: ReactNode
}

export function Input({ icon, className = '', ...props }: InputProps) {
  return (
    <div className="relative w-full">
      {icon ? (
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gleam-faint">
          {icon}
        </span>
      ) : null}
      <input
        className={`w-full rounded-gleam-md border border-white/[0.06] bg-gleam-panel py-2.5 text-sm text-gleam-text outline-none transition-[border,box-shadow] placeholder:text-gleam-faint focus:border-gleam-gold focus:shadow-goldRing ${icon ? 'pl-10 pr-4' : 'px-4'} ${className}`}
        {...props}
      />
    </div>
  )
}

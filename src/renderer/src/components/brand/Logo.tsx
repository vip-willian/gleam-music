import { useId } from 'react'

type LogoProps = {
  size?: 96 | 48 | 38
  className?: string
}

export function Logo({ size = 48, className }: LogoProps) {
  const gradId = useId().replace(/:/g, '')

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <circle cx="256" cy="256" r="200" fill="rgba(245,166,35,0.04)" />
      <circle
        cx="256"
        cy="256"
        r="118"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="5"
        opacity="0.25"
      />
      <circle
        cx="256"
        cy="256"
        r="106"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="2"
        opacity="0.1"
      />
      <g transform="translate(256, 256)">
        <path
          d="M -76 0 C -76 -54, -54 -94, 0 -94 C 54 -94, 76 -54, 76 0 C 76 54, 54 94, 0 94"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="10"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M 76 0 L 44 0"
          stroke={`url(#${gradId})`}
          strokeWidth="10"
          strokeLinecap="round"
          opacity="0.85"
        />
        <circle cx="76" cy="0" r="10" fill={`url(#${gradId})`} opacity="0.5">
          <animate attributeName="r" values="10;16;10" dur="2.6s" repeatCount="indefinite" />
          <animate
            attributeName="opacity"
            values="0.5;0.1;0.5"
            dur="2.6s"
            repeatCount="indefinite"
          />
        </circle>
      </g>
      <g transform="translate(256, 252)">
        <ellipse
          cx="-18"
          cy="-12"
          rx="16"
          ry="22"
          transform="rotate(-22,-18,-12)"
          fill={`url(#${gradId})`}
          opacity="0.95"
        />
        <rect x="4" y="-40" width="5" height="54" rx="2.5" fill={`url(#${gradId})`} opacity="0.95" />
        <path
          d="M 9 -40 C 32 -36, 42 -20, 38 2 C 36 8, 30 12, 26 9 C 32 -4, 22 -20, 9 -24 Z"
          fill={`url(#${gradId})`}
          opacity="0.85"
        />
        <circle cx="40" cy="10" r="5.5" fill={`url(#${gradId})`} opacity="0.7">
          <animate attributeName="opacity" values="0.4;0.9;0.4" dur="2.6s" repeatCount="indefinite" />
        </circle>
        <circle cx="50" cy="20" r="3.5" fill={`url(#${gradId})`} opacity="0.5">
          <animate attributeName="opacity" values="0.3;0.7;0.3" dur="3.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="42" cy="-28" r="3" fill={`url(#${gradId})`} opacity="0.5">
          <animate attributeName="opacity" values="0.4;0.8;0.4" dur="2.2s" repeatCount="indefinite" />
        </circle>
      </g>
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F7C948" />
          <stop offset="45%" stopColor="#F5A623" />
          <stop offset="100%" stopColor="#D48A1A" />
        </linearGradient>
      </defs>
    </svg>
  )
}

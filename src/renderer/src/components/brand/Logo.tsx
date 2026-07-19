import { useId } from 'react'

type LogoProps = {
  size?: number
  className?: string
  /** splash 稿含底部「拾光 / GLEAM」字标 */
  withWordmark?: boolean
}

export function Logo({ size = 42, className, withWordmark = false }: LogoProps) {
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
      <circle cx="256" cy="256" r={withWordmark ? 220 : 190} fill="rgba(245,166,35,0.03)" />
      {withWordmark ? <circle cx="256" cy="256" r="160" fill="rgba(245,166,35,0.02)" /> : null}
      <circle
        cx="256"
        cy="256"
        r={withWordmark ? 130 : 110}
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth={withWordmark ? 5 : 4}
        opacity="0.2"
      />
      <circle
        cx="256"
        cy="256"
        r={withWordmark ? 118 : 98}
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth={withWordmark ? 2 : 1.5}
        opacity="0.08"
      />
      <g transform="translate(256, 256)">
        <path
          d={
            withWordmark
              ? 'M -84 0 C -84 -60, -60 -104, 0 -104 C 60 -104, 84 -60, 84 0 C 84 60, 60 104, 0 104'
              : 'M -72 0 C -72 -50, -50 -88, 0 -88 C 50 -88, 72 -50, 72 0 C 72 50, 50 88, 0 88'
          }
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={withWordmark ? 11 : 9}
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d={withWordmark ? 'M 84 0 L 50 0' : 'M 72 0 L 42 0'}
          stroke={`url(#${gradId})`}
          strokeWidth={withWordmark ? 11 : 9}
          strokeLinecap="round"
          opacity="0.85"
        />
        <circle
          cx={withWordmark ? 84 : 72}
          cy="0"
          r={withWordmark ? 11 : 8}
          fill={`url(#${gradId})`}
          opacity="0.5"
        >
          <animate
            attributeName="r"
            values={withWordmark ? '11;17;11' : '8;13;8'}
            dur="2.8s"
            repeatCount="indefinite"
          />
          <animate attributeName="opacity" values="0.5;0.15;0.5" dur="2.8s" repeatCount="indefinite" />
        </circle>
      </g>
      <g transform={`translate(256, ${withWordmark ? 250 : 250})`}>
        <ellipse
          cx={withWordmark ? -20 : -17}
          cy={withWordmark ? -13 : -11}
          rx={withWordmark ? 18 : 15}
          ry={withWordmark ? 24 : 20}
          transform={`rotate(-22,${withWordmark ? -20 : -17},${withWordmark ? -13 : -11})`}
          fill={`url(#${gradId})`}
          opacity="0.95"
        />
        <rect
          x="4"
          y={withWordmark ? -46 : -38}
          width={withWordmark ? 5.5 : 4.8}
          height={withWordmark ? 60 : 50}
          rx={withWordmark ? 2.8 : 2.4}
          fill={`url(#${gradId})`}
          opacity="0.95"
        />
        <path
          d={
            withWordmark
              ? 'M 9.5 -46 C 36 -42, 48 -22, 42 4 C 40 10, 32 15, 28 12 C 35 -4, 22 -22, 9.5 -26 Z'
              : 'M 8.8 -38 C 30 -34, 40 -18, 36 2 C 34 7, 28 11, 24 8 C 30 -4, 20 -18, 8.8 -22 Z'
          }
          fill={`url(#${gradId})`}
          opacity="0.85"
        />
        <circle
          cx={withWordmark ? 44 : 38}
          cy={withWordmark ? 12 : 10}
          r={withWordmark ? 6 : 4.5}
          fill={`url(#${gradId})`}
          opacity="0.7"
        >
          <animate attributeName="opacity" values="0.4;0.9;0.4" dur="2.8s" repeatCount="indefinite" />
        </circle>
        <circle
          cx={withWordmark ? 54 : 47}
          cy={withWordmark ? 24 : 19}
          r={withWordmark ? 3.5 : 2.8}
          fill={`url(#${gradId})`}
          opacity="0.5"
        >
          <animate attributeName="opacity" values="0.3;0.7;0.3" dur="3.2s" repeatCount="indefinite" />
        </circle>
        <circle
          cx={withWordmark ? 46 : 40}
          cy={withWordmark ? -30 : -26}
          r={withWordmark ? 3.5 : 2.8}
          fill={`url(#${gradId})`}
          opacity="0.5"
        >
          <animate attributeName="opacity" values="0.4;0.8;0.4" dur="2.2s" repeatCount="indefinite" />
        </circle>
      </g>
      {withWordmark ? (
        <g transform="translate(256, 370)">
          <text
            x="0"
            y="0"
            textAnchor="middle"
            fontFamily="Inter, sans-serif"
            fontSize="34"
            fontWeight="700"
            fill="#f0ede8"
            letterSpacing="2"
          >
            拾光
          </text>
          <text
            x="0"
            y="26"
            textAnchor="middle"
            fontFamily="Inter, sans-serif"
            fontSize="14"
            fontWeight="400"
            fill="#9a948d"
            letterSpacing="3.5"
          >
            GLEAM
          </text>
        </g>
      ) : null}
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

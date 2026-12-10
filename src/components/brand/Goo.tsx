// "Goo", the Gizagoo mascot, drawn inline so it can blink and bounce.
// Mirrors public/brand/gizagoo-icon.svg.
const BLOB =
  'M64 12C97 12 116 32 116 61C116 83 106 97 93 102C89 104 88 107 88 111C88 117 84 121 79 121C74 121 70 117 70 111C70 107 68 105 63 105C31 105 12 89 12 60C12 32 32 12 64 12Z'

type GooProps = {
  className?: string
  body?: string
  animated?: boolean
}

export default function Goo({ className = '', body = '#FF6A13', animated = false }: GooProps) {
  return (
    <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
      <path d={BLOB} fill="#2A0E4A" transform="translate(5 5)" />
      <path d={BLOB} fill={body} stroke="#2A0E4A" strokeWidth="6" strokeLinejoin="round" />
      <path d="M30 34c6-8 14-11 22-11" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="6" strokeLinecap="round" />
      <g className={animated ? 'origin-[64px_53px] motion-safe:animate-blink' : undefined}>
        <circle cx="47" cy="55" r="16" fill="#fff" stroke="#2A0E4A" strokeWidth="5" />
        <circle cx="83" cy="55" r="16" fill="#fff" stroke="#2A0E4A" strokeWidth="5" />
        <circle cx="51" cy="51" r="7" fill="#2A0E4A" />
        <circle cx="87" cy="51" r="7" fill="#2A0E4A" />
      </g>
      <path d="M55 80Q65 88 75 80" fill="none" stroke="#2A0E4A" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

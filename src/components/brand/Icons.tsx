import type { SVGProps } from 'react'
import type { IconKey } from '../../lib/games'
import type { VenueIconKey } from '../../lib/content'

type P = SVGProps<SVGSVGElement>

function Base({ children, ...props }: P) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

const gameIcons: Record<IconKey, (p: P) => JSX.Element> = {
  trivia: (p) => (
    <Base {...p}>
      <path d="M17 17a7 7 0 1 1 10 6.3c-2 1-3 2.4-3 4.7v1" />
      <circle cx="24" cy="36" r="1.2" fill="currentColor" />
      <rect x="6" y="6" width="36" height="36" rx="12" />
    </Base>
  ),
  boss: (p) => (
    <Base {...p}>
      <path d="M9 18l5 5 10-13 10 13 5-5-3 20H12z" />
      <circle cx="19" cy="29" r="1.5" fill="currentColor" />
      <circle cx="29" cy="29" r="1.5" fill="currentColor" />
    </Base>
  ),
  sketch: (p) => (
    <Base {...p}>
      <path d="M31 7l10 10-22 22H9V29z" />
      <path d="M26 12l10 10" />
      <path d="M8 43c6-3 10 2 16-1" />
    </Base>
  ),
  kitchen: (p) => (
    <Base {...p}>
      <path d="M6 22h28v6a10 10 0 0 1-10 10h-8A10 10 0 0 1 6 28z" />
      <path d="M34 25h8" />
      <path d="M14 14c0-3 3-3 3-6M22 14c0-3 3-3 3-6" />
    </Base>
  ),
  bingo: (p) => (
    <Base {...p}>
      <circle cx="24" cy="24" r="17" />
      <circle cx="24" cy="24" r="8" />
      <path d="M22 21.5h3v5" />
    </Base>
  ),
  ludo: (p) => (
    <Base {...p}>
      <circle cx="24" cy="13" r="6" />
      <path d="M18 23h12l4 17H14z" />
      <path d="M11 40h26" />
    </Base>
  ),
  dice: (p) => (
    <Base {...p}>
      <rect x="7" y="7" width="34" height="34" rx="9" />
      <circle cx="16" cy="16" r="1.8" fill="currentColor" />
      <circle cx="24" cy="24" r="1.8" fill="currentColor" />
      <circle cx="32" cy="32" r="1.8" fill="currentColor" />
    </Base>
  ),
  tiles: (p) => (
    <Base {...p}>
      <path d="M16 6l9 5v10l-9 5-9-5V11z" />
      <path d="M32 22l9 5v10l-9 5-9-5V27z" />
      <path d="M16 30v10" />
    </Base>
  ),
  ships: (p) => (
    <Base {...p}>
      <path d="M6 28h36l-5 10H11z" />
      <path d="M14 28v-8h16v8M20 20v-7h6" />
      <path d="M6 43c3 0 3-2 6-2s3 2 6 2 3-2 6-2 3 2 6 2 3-2 6-2 3 2 6 2" />
    </Base>
  ),
  words: (p) => (
    <Base {...p}>
      <rect x="6" y="6" width="16" height="16" rx="5" />
      <rect x="26" y="6" width="16" height="16" rx="5" />
      <rect x="6" y="26" width="16" height="16" rx="5" />
      <path d="M11 17l3-7 3 7M31 10h6l-6 7h6M29 32l3 5 3-5" />
    </Base>
  ),
  mystery: (p) => (
    <Base {...p}>
      <circle cx="20" cy="20" r="12" />
      <path d="M29 29l12 12" />
      <path d="M16 18a4 4 0 1 1 5.5 3.7c-1 .5-1.5 1.3-1.5 2.3" />
    </Base>
  ),
}

export function GameIcon({ name, ...props }: P & { name: IconKey }) {
  const Icon = gameIcons[name]
  return <Icon {...props} />
}

const venueIcons: Record<VenueIconKey, (p: P) => JSX.Element> = {
  pub: (p) => (
    <Base {...p}>
      <path d="M12 12h20v26a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z" />
      <path d="M32 18h4a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-4" />
      <path d="M12 12c0-5 4-6 7-5 2-3 7-3 9 0 3-1 5 1 4 5" />
    </Base>
  ),
  bar: (p) => (
    <Base {...p}>
      <path d="M8 8h32L24 26z" />
      <path d="M24 26v14M16 41h16" />
      <circle cx="31" cy="13" r="1.5" fill="currentColor" />
    </Base>
  ),
  hotel: (p) => (
    <Base {...p}>
      <path d="M5 38V14M5 30h38v8M43 30v-4a6 6 0 0 0-6-6H22v10" />
      <circle cx="14" cy="24" r="4" />
    </Base>
  ),
  club: (p) => (
    <Base {...p}>
      <path d="M24 6l5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1z" />
    </Base>
  ),
  cruise: (p) => (
    <Base {...p}>
      <path d="M5 28h38l-6 10H11z" />
      <path d="M11 28v-7h26v7M17 21v-7h12v7" />
      <path d="M31 14V9" />
    </Base>
  ),
  leisure: (p) => (
    <Base {...p}>
      <circle cx="18" cy="30" r="11" />
      <circle cx="15" cy="26" r="1.5" fill="currentColor" />
      <circle cx="21" cy="25" r="1.5" fill="currentColor" />
      <path d="M33 8c-2 0-3 2-3 4 0 3 2 6 2 9l-1 3h6l-1-3c0-3 2-6 2-9 0-2-1-4-3-4z" />
    </Base>
  ),
}

export function VenueIcon({ name, ...props }: P & { name: VenueIconKey }) {
  const Icon = venueIcons[name]
  return <Icon {...props} />
}

import type { ReactNode } from 'react'

export default function SectionHead({
  eyebrow,
  title,
  intro,
  center = false,
}: {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  center?: boolean
}) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="goo-eyebrow">{eyebrow}</p>
      <h2 className="goo-h2">{title}</h2>
      {intro && <p className={`mt-4 text-lg text-goo-plum ${center ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>{intro}</p>}
    </div>
  )
}

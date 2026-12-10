import { steps } from '../../lib/content'
import SectionHead from './SectionHead'

const blobs = ['bg-goo-tangerine', 'bg-goo-yolk', 'bg-goo-mint']

export default function HowItWorks({ id = 'how' }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-28 border-y-[3px] border-goo-grape bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead eyebrow="How it works" title="Licence it. Set it up. Let them play." />
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.n} className="relative">
              <span
                className={`goo-display grid h-20 w-20 place-items-center rounded-[46%_54%_42%_58%/55%_45%_55%_45%] border-[3px] border-goo-grape text-4xl shadow-goo ${blobs[i]}`}
                aria-hidden="true"
              >
                {step.n}
              </span>
              <h3 className="goo-display mt-6 text-2xl md:text-3xl">
                <span className="sr-only">Step {step.n}: </span>
                {step.title}
              </h3>
              <p className="mt-2 text-goo-plum">{step.line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

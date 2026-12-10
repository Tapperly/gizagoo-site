import { faqs } from '../../lib/content'

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-28 border-t-[3px] border-goo-grape bg-white py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <p className="goo-eyebrow">FAQ</p>
          <h2 className="goo-h2">Good questions.</h2>
        </div>
        <div className="mt-12 grid gap-4">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-3xl border-[3px] border-goo-grape bg-goo-cream shadow-goo-sm open:bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-lg font-semibold md:px-6 md:text-xl [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden="true"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-[3px] border-goo-grape bg-goo-yolk text-xl leading-none transition duration-300 ease-bounce group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-goo-plum md:px-6">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

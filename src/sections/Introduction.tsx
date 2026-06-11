import { Reveal } from '../components/Reveal'
import { INTRODUCTION } from '../data/exhibition'

/** Salle I : le texte du commissaire. */
export function Introduction() {
  return (
    <section
      id="introduction"
      aria-labelledby="introduction-title"
      className="scroll-mt-12 px-6 py-28 sm:py-40"
    >
      <div className="mx-auto max-w-2xl">
        <Reveal effect="up">
          <p className="text-center text-[11px] font-medium uppercase tracking-cap text-bronze">
            Salle I — Le propos
          </p>
          <h2
            id="introduction-title"
            className="mt-5 text-center font-display text-4xl font-light sm:text-5xl"
          >
            Lire la ville
          </h2>
          <div
            className="mx-auto mt-7 h-px w-12 bg-bronze/60"
            aria-hidden="true"
          />
        </Reveal>

        <div className="mt-14 space-y-8">
          {INTRODUCTION.map((paragraph, index) => (
            <Reveal key={index} effect="up" delay={index * 0.08}>
              <p
                className={
                  index === 0
                    ? 'font-display text-[22px] font-light leading-[1.65] text-ink first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[64px] first-letter:leading-[0.85] first-letter:text-bronze'
                    : 'text-[16px] font-light leading-[1.9] text-ink-soft'
                }
              >
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal effect="fade" delay={0.2}>
          <p className="mt-14 text-center font-display text-lg italic text-ink-faint">
            — Le commissaire de l’exposition
          </p>
        </Reveal>
      </div>
    </section>
  )
}

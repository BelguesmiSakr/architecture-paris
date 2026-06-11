import { CuratorNote } from '../components/CuratorNote'
import { Figure } from '../components/Figure'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { DIPTYCHS } from '../data/exhibition'
import type { SelectedPhotoId } from '../data/photos'
import { getPhoto } from '../utils/photos'

/** Salle III : les paires en dialogue. */
export function DiptychGallery() {
  return (
    <section
      aria-labelledby="diptychs-title"
      className="border-t border-line bg-paper-deep/50 py-28 sm:py-40"
    >
      <SectionHeading
        numeral="III"
        kicker="Dialogues"
        title="Diptyques"
        lead="Deux images mises face à face cessent d’être des vues : elles deviennent une conversation — géométries parentes, siècles opposés, lumières contraires."
        id="diptychs-title"
      />

      <div className="mx-auto mt-24 flex max-w-6xl flex-col gap-32 px-6 sm:gap-44">
        {DIPTYCHS.map((diptych, index) => {
          const [first, second] = diptych.photoIds
          const left = getPhoto(first as SelectedPhotoId)
          const right = getPhoto(second as SelectedPhotoId)
          const reversed = index % 2 === 1

          return (
            <article key={diptych.id}>
              <Reveal effect="up">
                <CuratorNote
                  title={`${romanize(index + 1)}. ${diptych.title}`}
                  note={diptych.note}
                  className={reversed ? 'ml-auto text-right' : ''}
                />
              </Reveal>

              <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-12 lg:gap-16">
                <Reveal effect="up">
                  <Figure
                    photo={left}
                    sizes="(min-width: 640px) 45vw, 100vw"
                  />
                </Reveal>
                <Reveal effect="up" delay={0.18} className="sm:mt-20">
                  <Figure
                    photo={right}
                    sizes="(min-width: 640px) 45vw, 100vw"
                  />
                </Reveal>
              </div>

              <Reveal effect="fade" delay={0.1}>
                <p
                  className={`mt-10 max-w-xl text-[13px] font-light leading-relaxed text-ink-faint ${
                    reversed ? '' : 'ml-auto text-right'
                  }`}
                >
                  {diptych.reason}
                </p>
              </Reveal>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function romanize(value: number): string {
  const numerals: readonly (readonly [number, string])[] = [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ]
  let remainder = value
  let result = ''
  for (const [amount, symbol] of numerals) {
    while (remainder >= amount) {
      result += symbol
      remainder -= amount
    }
  }
  return result
}

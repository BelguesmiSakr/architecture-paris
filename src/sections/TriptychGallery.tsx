import { CuratorNote } from '../components/CuratorNote'
import { Figure } from '../components/Figure'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { TRIPTYCHS } from '../data/exhibition'
import type { SelectedPhotoId } from '../data/photos'
import { getPhoto } from '../utils/photos'

/** Salle IV : les trios en progression. */
export function TriptychGallery() {
  return (
    <section
      aria-labelledby="triptychs-title"
      className="border-t border-line py-28 sm:py-40"
    >
      <SectionHeading
        numeral="IV"
        kicker="Progressions"
        title="Triptyques"
        lead="Trois images lues de gauche à droite composent un mouvement : on approche, on entre, on lève les yeux. Le triptyque est la phrase complète de l’exposition."
        id="triptychs-title"
      />

      <div className="mx-auto mt-24 flex max-w-6xl flex-col gap-32 px-6 sm:gap-44">
        {TRIPTYCHS.map((triptych) => (
          <article key={triptych.id}>
            <Reveal effect="up" className="text-center">
              <CuratorNote
                title={triptych.title}
                note={triptych.note}
                className="mx-auto"
              />
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6 lg:gap-10">
              {triptych.photoIds.map((photoId, position) => (
                <Reveal
                  key={photoId}
                  effect="up"
                  delay={position * 0.16}
                  className={position === 1 ? 'sm:-mt-10' : ''}
                >
                  <Figure
                    photo={getPhoto(photoId as SelectedPhotoId)}
                    sizes="(min-width: 640px) 30vw, 100vw"
                  />
                </Reveal>
              ))}
            </div>

            <Reveal effect="fade" delay={0.1}>
              <p className="mx-auto mt-10 max-w-xl text-center text-[13px] font-light leading-relaxed text-ink-faint">
                {triptych.reason}
              </p>
            </Reveal>

            {triptych.companionPhotoId && (
              <Reveal effect="up" delay={0.2} className="mt-12 flex justify-center">
                <div className="w-full max-w-xs sm:max-w-sm">
                  <Figure
                    photo={getPhoto(triptych.companionPhotoId as SelectedPhotoId)}
                    sizes="(min-width: 640px) 24rem, 100vw"
                  />
                </div>
              </Reveal>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

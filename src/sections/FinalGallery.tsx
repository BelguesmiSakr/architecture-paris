import { Figure } from '../components/Figure'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { FINAL_GALLERY } from '../data/exhibition'
import { getPhoto } from '../utils/photos'

/** Salle V : la galerie finale, en maçonnerie. */
export function FinalGallery() {
  return (
    <section
      aria-labelledby="gallery-title"
      className="border-t border-line bg-paper-deep/50 py-28 sm:py-40"
    >
      <SectionHeading
        numeral="V"
        kicker="Cabinet"
        title="Galerie"
        lead="Le cabinet de l’exposition : les autres regards de la sélection, du zinc haussmannien au minaret dans la nuit, accrochés au plus près les uns des autres."
        id="gallery-title"
      />

      <div className="mx-auto mt-24 max-w-6xl px-6">
        <div className="columns-1 gap-8 sm:columns-2 lg:columns-3">
          {FINAL_GALLERY.map((photoId, index) => (
            <Reveal
              key={photoId}
              effect="up"
              delay={(index % 3) * 0.12}
              className="mb-8 break-inside-avoid"
            >
              <Figure
                photo={getPhoto(photoId)}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

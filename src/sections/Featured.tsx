import { motion } from 'framer-motion'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { FEATURED_WORKS } from '../data/exhibition'
import { useParallax } from '../hooks/useParallax'
import type { FeaturedWork } from '../types/exhibition'
import { aspectRatio, getPhoto, photoUrl } from '../utils/photos'
import type { SelectedPhotoId } from '../data/photos'

function FeaturedRow({ work, index }: { work: FeaturedWork; index: number }) {
  const photo = getPhoto(work.photoId as SelectedPhotoId)
  const { ref, y } = useParallax<HTMLDivElement>(34)
  const reversed = index % 2 === 1

  return (
    <article
      className={`flex flex-col items-center gap-10 md:gap-16 lg:gap-24 ${
        reversed ? 'md:flex-row-reverse' : 'md:flex-row'
      }`}
    >
      <Reveal effect="scale" className="w-full md:w-[58%]">
        <div
          ref={ref}
          className="overflow-hidden bg-paper-deep"
          style={{ aspectRatio: aspectRatio(photo) }}
        >
          <motion.img
            src={photoUrl(photo)}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 768px) 58vw, 100vw"
            loading="lazy"
            decoding="async"
            style={{ y }}
            className="h-[calc(100%+80px)] w-full -translate-y-10 object-cover"
          />
        </div>
      </Reveal>

      <Reveal
        effect="up"
        delay={0.15}
        className={`w-full md:w-[42%] ${reversed ? 'md:text-right' : ''}`}
      >
        <p className="text-[11px] font-medium uppercase tracking-cap text-bronze">
          {work.kicker}
        </p>
        <h3 className="mt-4 font-display text-3xl font-light italic sm:text-4xl">
          {photo.title}
        </h3>
        <p className="mt-2 text-[10px] font-medium uppercase tracking-cap text-ink-faint">
          {photo.location}
        </p>
        <p className="mt-6 text-[15px] font-light leading-[1.85] text-ink-soft">
          {work.note}
        </p>
      </Reveal>
    </article>
  )
}

/** Salle II : les œuvres majeures, seules, en grand format. */
export function Featured() {
  return (
    <section
      aria-labelledby="featured-title"
      className="border-t border-line bg-paper py-28 sm:py-40"
    >
      <SectionHeading
        numeral="II"
        kicker="Grand format"
        title="Œuvres majeures"
        lead="Six photographies présentées seules, comme autant de stations du parcours : chacune condense un moment du dialogue entre la ville et son architecture."
        id="featured-title"
      />

      <div className="mx-auto mt-24 flex max-w-6xl flex-col gap-28 px-6 sm:gap-40">
        {FEATURED_WORKS.map((work, index) => (
          <FeaturedRow key={work.photoId} work={work} index={index} />
        ))}
      </div>
    </section>
  )
}

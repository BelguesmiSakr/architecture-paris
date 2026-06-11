import { Reveal } from '../components/Reveal'
import { EXHIBITION } from '../data/exhibition'
import { ALL_PHOTOS } from '../data/photos'

/** Salle de sortie : crédits et colophon. */
export function Credits() {
  return (
    <footer
      aria-label="Crédits"
      className="bg-night px-6 py-28 text-paper sm:py-36"
    >
      <div className="mx-auto max-w-2xl text-center">
        <Reveal effect="up">
          <p className="text-[11px] font-medium uppercase tracking-cap text-bronze">
            Colophon
          </p>
          <h2 className="mt-6 font-display text-4xl font-light sm:text-5xl">
            {EXHIBITION.title}
          </h2>
          <p className="mt-3 font-display text-xl italic text-paper/70">
            {EXHIBITION.subtitle}
          </p>
        </Reveal>

        <Reveal effect="fade" delay={0.15}>
          <div
            className="mx-auto mt-10 h-px w-12 bg-bronze/60"
            aria-hidden="true"
          />
          <p className="mt-10 text-[15px] font-light leading-[1.9] text-paper/75">
            Une exposition photographique consacrée à l’architecture de Paris
            et de ses environs — {ALL_PHOTOS.length} photographies retenues
            parmi un corpus de 161 images, du gothique de Notre-Dame et de
            Saint-Eustache au verre de La Défense, en passant par Pierrefonds,
            les toits haussmanniens et les nouveaux quartiers du Grand Paris.
          </p>
        </Reveal>

        <Reveal effect="fade" delay={0.25}>
          <dl className="mt-14 space-y-5 text-[13px] font-light">
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-cap text-paper/45">
                Photographies &amp; commissariat
              </dt>
              <dd className="mt-1.5 font-display text-lg text-paper">
                {EXHIBITION.author}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-cap text-paper/45">
                Cadre
              </dt>
              <dd className="mt-1.5 text-paper/75">
                {EXHIBITION.context} · {EXHIBITION.year}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-cap text-paper/45">
                Prises de vue
              </dt>
              <dd className="mt-1.5 text-paper/75">
                Paris · Pierrefonds · La Défense · Grand Paris — mai &amp; juin
                2026
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal effect="fade" delay={0.35}>
          <p className="mt-16 border-t border-paper/10 pt-8 text-[11px] font-light tracking-wide text-paper/40">
            © {EXHIBITION.year} {EXHIBITION.author} — Toutes les photographies
            sont l’œuvre de l’auteur.
          </p>
        </Reveal>
      </div>
    </footer>
  )
}

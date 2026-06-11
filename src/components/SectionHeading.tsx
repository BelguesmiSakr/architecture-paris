import { Reveal } from './Reveal'

interface SectionHeadingProps {
  /** Numéro de salle, en chiffres romains (ex. « II »). */
  numeral: string
  /** Intitulé court au-dessus du titre. */
  kicker: string
  title: string
  /** Texte d'accompagnement optionnel. */
  lead?: string
  id?: string
}

/** En-tête de section au registre muséal. */
export function SectionHeading({
  numeral,
  kicker,
  title,
  lead,
  id,
}: SectionHeadingProps) {
  return (
    <Reveal effect="up" className="mx-auto max-w-2xl px-6 text-center">
      <p className="text-[11px] font-medium uppercase tracking-cap text-bronze">
        Salle {numeral} — {kicker}
      </p>
      <h2
        id={id}
        className="mt-5 font-display text-4xl font-light leading-tight sm:text-5xl"
      >
        {title}
      </h2>
      <div className="mx-auto mt-7 h-px w-12 bg-bronze/60" aria-hidden="true" />
      {lead ? (
        <p className="mt-7 text-[15px] font-light leading-relaxed text-ink-soft">
          {lead}
        </p>
      ) : null}
    </Reveal>
  )
}

interface CuratorNoteProps {
  title: string
  note: string
  reason?: string
  className?: string
}

/** Cartel curatorial d'un groupe d'œuvres (diptyque, triptyque). */
export function CuratorNote({
  title,
  note,
  reason,
  className = '',
}: CuratorNoteProps) {
  return (
    <div className={`max-w-xl ${className}`}>
      <h3 className="font-display text-2xl font-light italic sm:text-3xl">
        {title}
      </h3>
      <p className="mt-4 text-[15px] font-light leading-relaxed text-ink-soft">
        {note}
      </p>
      {reason ? (
        <p className="mt-4 border-l border-bronze/50 pl-4 text-[13px] font-light leading-relaxed text-ink-faint">
          {reason}
        </p>
      ) : null}
    </div>
  )
}

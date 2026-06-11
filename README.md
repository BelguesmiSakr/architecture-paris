# Architecture Parisienne — Regards Urbains

Exposition photographique en ligne — projet scolaire de photographie.
35 images sélectionnées parmi un corpus de 161 (voir `docs/photo-analysis.md`),
organisées en parcours muséal : œuvres majeures, diptyques, triptyques et galerie.

## Lancer le projet

```bash
npm install   # installe aussi TypeScript (ajouté aux devDependencies)
npm run dev   # serveur de développement
npm run build # vérification TypeScript + build de production
```

## Structure

```
docs/photo-analysis.md   Analyse et classement des 161 photographies
public/photos/           Corpus photographique complet
src/
├── components/          LazyImage, Reveal, Figure, CuratorNote, SectionHeading
├── sections/            Hero, Introduction, Featured, DiptychGallery,
│                        TriptychGallery, FinalGallery, Credits
├── data/                photos.ts (sélection), exhibition.ts (curation)
├── hooks/               useParallax
├── types/               exhibition.ts (typage strict)
└── utils/               photos.ts, motion.ts
```

## Technique

React 19 · TypeScript strict · Tailwind CSS 4 · Framer Motion 12.
Images paresseuses à ratio réservé (zéro layout shift), parallaxe subtile,
révélations au scroll, respect de `prefers-reduced-motion`, sémantique et
textes alternatifs soignés.

Photographies & commissariat : Sakr Belguesmi — 2026.

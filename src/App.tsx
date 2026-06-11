import { Credits } from './sections/Credits'
import { DiptychGallery } from './sections/DiptychGallery'
import { Featured } from './sections/Featured'
import { FinalGallery } from './sections/FinalGallery'
import { Hero } from './sections/Hero'
import { Introduction } from './sections/Introduction'
import { TriptychGallery } from './sections/TriptychGallery'

/** L'exposition — un seul parcours, sept salles. */
export default function App() {
  return (
    <>
      <a
        href="#introduction"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Aller au contenu
      </a>
      <Hero />
      <main>
        <Introduction />
        <Featured />
        <DiptychGallery />
        <TriptychGallery />
        <FinalGallery />
      </main>
      <Credits />
    </>
  )
}

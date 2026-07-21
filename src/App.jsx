import { lazy, Suspense, memo, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Hero from './sections/Hero'
import LeftPanel from './components/layout/LeftPanel'
import About from './sections/About'
import Experience from './sections/Experience'
import CursorSpotlight from './components/ui/CursorSpotlight'

/* ── below-the-fold sections: lazy loaded so the initial bundle
      (Hero + About + Experience) stays small and the first paint
      is fast. These load in while the user is still reading the
      hero/about, so there's no visible delay when they scroll. ── */
const Projects = lazy(() => import('./sections/Projects'))
const Skills    = lazy(() => import('./sections/Skills'))
const Contact   = lazy(() => import('./sections/Contact'))
const Footer    = lazy(() => import('./components/layout/Footer'))

/* ── shared easing so every animation in the app feels consistent ── */
const EASE_STANDARD = [0.25, 0.46, 0.45, 0.94]

/* ── reusable scroll-reveal wrapper (memoized — it's used many
      times and its props rarely change between renders) ── */
export const FadeUp = memo(function FadeUp({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, ease: EASE_STANDARD, delay }}
    >
      {children}
    </motion.div>
  )
})

/* ── simple desktop check so CursorSpotlight never mounts on
      mobile/tablet (saves GPU, and the effect is invisible on
      touch devices anyway since there's no cursor to track) ── */
function useIsDesktop(breakpoint = 1024) {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= breakpoint : false
  )
  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= breakpoint)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [breakpoint])
  return isDesktop
}

export default function App() {
  const isDesktop = useIsDesktop()

  return (
    <div className="min-h-screen bg-navy text-slate-light font-sans relative">

      {/* ── Global grid texture (covers entire page) ── */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          opacity: 0.015,
          backgroundImage: `
            linear-gradient(#64ffda 1px, transparent 1px),
            linear-gradient(90deg, #64ffda 1px, transparent 1px)
          `,
          backgroundSize: '56px 56px',
        }}
      />

      {/* ── Everything above the grid ── */}
      <div className="relative z-10">
        {isDesktop && <CursorSpotlight />}
        <Navbar />

        {/* Hero loads instantly — no fade-in delay on the first screen */}
        <Hero />

        <motion.div
          className="max-w-screen-xl mx-auto px-6 lg:px-16 lg:flex lg:gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: EASE_STANDARD }}
        >
          {/* LEFT — sticky panel, desktop only. Hidden below lg because
              Hero already covers name/tagline/location/socials/resume
              for mobile & tablet — showing LeftPanel too just duplicates it. */}
          <aside className="hidden lg:flex lg:w-[45%] lg:sticky lg:top-0 lg:h-screen lg:flex-col lg:justify-between lg:py-24">
            <LeftPanel />
          </aside>

          {/* RIGHT — scrollable sections.
              About & Experience render eagerly (above the fold on most
              screens). Each section already handles its own scroll-reveal
              internally (useReveal + fadeStyle), so they're rendered
              directly here instead of double-wrapped in FadeUp. */}
          <main className="lg:w-[55%] lg:py-24">
            <About />
            <Experience />

            <Suspense fallback={null}>
              <Projects />
              <Skills />
              <Contact />
              <Footer />
            </Suspense>
          </main>
        </motion.div>
      </div>

    </div>
  )
}
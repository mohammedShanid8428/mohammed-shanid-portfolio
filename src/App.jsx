import { useRef } from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Hero from './sections/Hero'
import LeftPanel from './components/layout/LeftPanel'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Contact from './sections/Contact'
import Footer from './components/layout/Footer'
import CursorSpotlight from './components/ui/CursorSpotlight'

/* ── reusable scroll-reveal wrapper ── */
export function FadeUp({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay }}
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  return (
    <motion.div
      className="min-h-screen bg-navy text-slate-light font-sans relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >

      {/* ── Global grid texture (covers entire page) ── */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          opacity: 0.022,
          backgroundImage: `
            linear-gradient(#64ffda 1px, transparent 1px),
            linear-gradient(90deg, #64ffda 1px, transparent 1px)
          `,
          backgroundSize: '56px 56px',
        }}
      />

      {/* ── Everything above the grid ── */}
      <div className="relative z-10">
        <CursorSpotlight />
        <Navbar />

        <Hero />

        <motion.div
          className="max-w-screen-xl mx-auto px-6 lg:px-16 lg:flex lg:gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
        >
          {/* LEFT — sticky panel */}
          <aside className="lg:w-[45%] lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col lg:justify-between lg:py-24">
            <LeftPanel />
          </aside>

          {/* RIGHT — scrollable sections */}
          <main className="lg:w-[55%] lg:py-24">
            <FadeUp><About /></FadeUp>
            <FadeUp delay={0.05}><Experience /></FadeUp>
            <FadeUp delay={0.05}><Projects /></FadeUp>
            <FadeUp delay={0.05}><Skills /></FadeUp>
            <FadeUp delay={0.05}><Contact /></FadeUp>
            <FadeUp delay={0.05}><Footer /></FadeUp>
          </main>
        </motion.div>
      </div>

    </motion.div>
  )
}
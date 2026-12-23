import Navbar from './components/layout/Navbar'
import LeftPanel from './components/layout/LeftPanel'
import Footer from './components/layout/Footer'
import CursorSpotlight from './components/ui/CursorSpotlight'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Contact from './sections/Contact'
import useIsDesktop from './hooks/useIsDesktop'

export default function App() {
  const isDesktop = useIsDesktop()

  return (
    <div className="min-h-screen bg-navy text-slate-light font-sans">
      {isDesktop && <CursorSpotlight />}
      <Navbar />
      <Hero />

      <div className="max-w-screen-xl mx-auto px-0 lg:px-16 lg:flex lg:gap-4">
        <aside className="hidden lg:block lg:w-[40%] lg:sticky lg:top-0 lg:h-screen lg:py-24">
          <LeftPanel />
        </aside>
        <main className="lg:w-[60%]">
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
          <Footer />
        </main>
      </div>
    </div>
  )
}

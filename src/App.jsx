import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Timeline from './components/Timeline'
import Contact from './components/Contact'
import Cursor from './components/Cursor'

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative">
      <div className="noise-bg pointer-events-none fixed inset-0 z-0" />

      <Cursor />

      <main className="relative z-10">
        <Hero />

        <div id="skills">
          <Skills />
        </div>

        <div id="projects">
          <Projects />
        </div>

        <div id="experience">
          <Timeline />
        </div>

        <div id="contact">
          <Contact />
        </div>
      </main>

      <footer className="relative z-10 border-t border-slate-900 bg-slate-950 py-10 text-center text-sm text-slate-500">
        <div className="mx-auto max-w-6xl px-4">
          <p>© {new Date().getFullYear()} Shamil Sajjad. Built with React, Tailwind, and Anime.js.</p>
        </div>
      </footer>
    </div>
  )
}

export default App

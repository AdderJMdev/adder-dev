import { useState, useEffect } from 'react'
import './index.css'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Tools from './components/Tools'
import Contact from './components/Contact'

function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'es')

  useEffect(() => {
    localStorage.setItem('lang', lang)
  }, [lang])

  const toggleLang = () => setLang(prev => prev === 'es' ? 'us' : 'es')

  return (
    <>
      <Navbar lang={lang} toggleLang={toggleLang} />
      <main>
        <Hero lang={lang} />
        <About lang={lang} />
        <Projects lang={lang} />
        <Skills lang={lang} />
        <Tools lang={lang} />
        <Contact lang={lang} />
      </main>
      <footer className="footer">
        <div className="container">
          <span className="text-dim">© 2025 adder.dev</span>
          <span className="text-dim"> — {lang === 'es' ? 'construido con react + vibe' : 'built with react + vibe'}</span>
        </div>
      </footer>
    </>
  )
}

export default App

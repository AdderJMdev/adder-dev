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
import Prices from './components/Prices'

function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'es')
  const [currentView, setCurrentView] = useState('portfolio')

  useEffect(() => {
    localStorage.setItem('lang', lang)
  }, [lang])

  const toggleLang = () => setLang(prev => prev === 'es' ? 'us' : 'es')

  const handleNavigate = (view) => {
    setCurrentView(view)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <Navbar lang={lang} toggleLang={toggleLang} onNavigate={handleNavigate} />
      <main>
        {currentView === 'portfolio' ? (
          <>
            <Hero lang={lang} />
            <About lang={lang} />
            <Projects lang={lang} />
            <Skills lang={lang} />
            <Tools lang={lang} />
            <Contact lang={lang} onQuoteClick={() => handleNavigate('prices')} />
          </>
        ) : (
          <Prices lang={lang} onBack={() => handleNavigate('portfolio')} />
        )}
      </main>
      <footer className="footer">
        <div className="container">
          <span className="text-dim">© 2025 adder.dev</span>
          <span className="text-dim"> — {lang === 'es' ? 'construido con react + vite' : 'built with react + vite'}</span>
        </div>
      </footer>
    </>
  )
}

export default App

import { useState, useEffect } from 'react'
import './Navbar.css'

const translations = {
    es: { about: 'sobre-mí', projects: 'proyectos', skills: 'habilidades', contact: 'contacto' },
    us: { about: 'about', projects: 'projects', skills: 'skills', contact: 'contact' }
}

export default function Navbar({ lang, toggleLang, onNavigate }) {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    const links = [
        { label: translations[lang].about, href: '#about' },
        { label: translations[lang].projects, href: '#projects' },
        { label: translations[lang].skills, href: '#skills' },
        { label: translations[lang].contact, href: '#contact' },
    ]

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const handleLinkClick = (e, href) => {
        setMenuOpen(false);
        if (href.startsWith('#')) {
            if (onNavigate) {
                onNavigate('portfolio');
            }
            
            const targetId = href.substring(1);
            
            // Wait for view to switch and element to be in DOM
            setTimeout(() => {
                const element = document.getElementById(targetId);
                if (element) {
                    const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 56;
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - navHeight;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }, 50);
        }
    };

    return (
        <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
            <div className="nav-inner container">
                <a 
                    href="#hero" 
                    className="nav-brand" 
                    onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(e, '#hero');
                    }}
                >
                    <span className="nav-prompt">~/</span>adder.dev
                </a>

                <button
                    className={`nav-burger${menuOpen ? ' open' : ''}`}
                    onClick={() => setMenuOpen(v => !v)}
                    aria-label="Toggle menu"
                >
                    <span /><span /><span />
                </button>

                <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
                    {links.map(l => (
                        <li key={l.label}>
                            <a 
                                href={l.href} 
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleLinkClick(e, l.href);
                                }}
                            >
                                <span className="nav-link-prefix">./</span>{l.label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <button 
                            className="nav-lang-btn" 
                            onClick={() => {
                                toggleLang();
                                setMenuOpen(false);
                            }}
                        >
                            <span className="nav-link-prefix">./</span>{lang === 'es' ? 'us' : 'es'}
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    )
}

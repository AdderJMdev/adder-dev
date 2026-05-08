import { useEffect, useState } from 'react'
import './Hero.css'

const rolesList = {
    es: ['desarrollador junior', 'creative developer', 'constructor de cosas', 'entusiasta de linux'],
    us: ['junior developer', 'creative developer', 'builder of things', 'linux enthusiast']
}

export default function Hero({ lang = 'es' }) {
    const roles = rolesList[lang] || rolesList.es
    const [roleIdx, setRoleIdx] = useState(0)
    const [displayed, setDisplayed] = useState('')
    const [deleting, setDeleting] = useState(false)
    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'green')

    useEffect(() => {
        setRoleIdx(0)
        setDisplayed('')
        setDeleting(false)
    }, [lang])

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
        localStorage.setItem('theme', theme)
    }, [theme])

    useEffect(() => {
        const full = roles[roleIdx]
        let timeout

        if (!deleting && displayed.length < full.length) {
            timeout = setTimeout(() => setDisplayed(full.slice(0, displayed.length + 1)), 80)
        } else if (!deleting && displayed.length === full.length) {
            timeout = setTimeout(() => setDeleting(true), 2000)
        } else if (deleting && displayed.length > 0) {
            timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
        } else if (deleting && displayed.length === 0) {
            setDeleting(false)
            setRoleIdx(i => (i + 1) % roles.length)
        }

        return () => clearTimeout(timeout)
    }, [displayed, deleting, roleIdx, roles])

    const handleScrollTo = (e, targetId) => {
        e.preventDefault();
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
    };

    const content = {
        es: {
            greeting: 'hola, soy',
            projects: 'ver proyectos',
            contact: 'contactar'
        },
        us: {
            greeting: "hi, i'm",
            projects: 'see projects',
            contact: 'contact'
        }
    }[lang]

    return (
        <section id="hero" className="hero">
            <div className="theme-switcher fade-in delay-6">
                <button 
                    className="theme-btn red" 
                    onClick={() => setTheme('red')}
                    title="Red Theme"
                    aria-label="Switch to red theme"
                />
                <button 
                    className="theme-btn yellow" 
                    onClick={() => setTheme('yellow')}
                    title="Yellow Theme"
                    aria-label="Switch to yellow theme"
                />
                <button 
                    className="theme-btn green" 
                    onClick={() => setTheme('green')}
                    title="Green Theme"
                    aria-label="Switch to green theme"
                />
            </div>
            <div className="hero-bg-grid" aria-hidden="true" />
            <div className="container hero-content">
                <p className="hero-greeting fade-in delay-1">
                    <span className="hero-prompt">$</span> {content.greeting}
                </p>
                <h1 className="hero-name fade-in delay-2">
                    ADDER<span className="hero-dot">.</span>DEV
                </h1>
                <p className="hero-role fade-in delay-3">
                    <span className="role-prefix">~/</span>
                    <span className="role-text">{displayed}</span>
                    <span className="cursor">█</span>
                </p>
                <div className="hero-cta fade-in delay-4">
                    <a 
                        href="#projects" 
                        className="btn-primary"
                        onClick={(e) => handleScrollTo(e, 'projects')}
                    >
                        {content.projects}
                    </a>
                    <a 
                        href="#contact" 
                        className="btn-ghost"
                        onClick={(e) => handleScrollTo(e, 'contact')}
                    >
                        {content.contact}
                    </a>
                </div>
                <div className="hero-scroll fade-in delay-5" aria-label="scroll down">
                    <span>scroll</span>
                    <span className="scroll-arrow">↓</span>
                </div>
            </div>
        </section>
    )
}

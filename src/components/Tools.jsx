import './Tools.css'

const toolsList = {
    es: [
        { name: 'vs codium', icon: '⬛', desc: 'editor principal' },
        { name: 'linux', icon: '⬛', desc: 'sistema operativo' },
        { name: 'git', icon: '⬛', desc: 'control de versiones' },
        { name: 'android studio', icon: '⬛', desc: 'desarrollo móvil' },
    ],
    us: [
        { name: 'vs codium', icon: '⬛', desc: 'main editor' },
        { name: 'linux', icon: '⬛', desc: 'operating system' },
        { name: 'git', icon: '⬛', desc: 'version control' },
        { name: 'android studio', icon: '⬛', desc: 'mobile development' },
    ]
}

export default function Tools({ lang = 'es' }) {
    const tools = toolsList[lang] || toolsList.es
    const title = lang === 'es' ? 'herramientas' : 'tools'

    return (
        <section id="tools" className="section tools">
            <div className="container">
                <p className="section-label">04 // which tool</p>
                <h2 className="section-title">{title}</h2>

                <div className="tools-grid">
                    {tools.map((t, i) => (
                        <div key={t.name} className="tool-card" style={{ animationDelay: `${i * 0.07}s` }}>
                            <span className="tool-prompt">$</span>
                            <div>
                                <p className="tool-name">{t.name}</p>
                                <p className="tool-desc">{t.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

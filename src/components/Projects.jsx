import "./Projects.css";

const projectsList = {
  es: [
    {
      id: "01",
      name: "axismadrid.com",
      desc: "Un landing page, minimalista y elegante.",
      tags: ["astro"],
      status: "live",
      link: "https://axismadrid.com/",
    },
    {
      id: "02",
      name: "Inversiones 360",
      desc: "Sitio web para inmobiliaria personalizado a preferencia del cliente.",
      tags: ["astro"],
      status: "live",
      link: "https://remarkable-pony-98066c.netlify.app/",
    },
    {
      id: "03",
      name: "MINI GOCIO",
      desc: "Aplicación de escritorio ERP/CRM/POS para Windows, administra mejor tu negocio facilmente y llévalo al siguiente nivel.",
      tags: ["rust", "tauri", "react"],
      status: "wip",
      link: "https://github.com/AdderJMdev/MINI-GOCIO",
    },
    {
      id: "04",
      name: "MCBLoader",
      desc: "Simple app para cargar complementos sin límites y rápido a Minecraft Bedrock.",
      tags: ["python"],
      status: "live",
      link: "https://modbay.org/mods/5831-mcbloader.html#download-links-section",
    },
  ],
  us: [
    {
      id: "01",
      name: "axismadrid.com",
      desc: "A landing page, minimalist and elegant.",
      tags: ["astro"],
      status: "live",
      link: "https://axismadrid.com/",
    },
    {
      id: "02",
      name: "Inversiones 360",
      desc: "Real estate website customized to client preferences.",
      tags: ["astro"],
      status: "live",
      link: "https://remarkable-pony-98066c.netlify.app/",
    },
    {
      id: "03",
      name: "MINI GOCIO",
      desc: "Desktop application ERP/CRM/POS for Windows, manage your business easily and take it to the next level.",
      tags: ["rust", "tauri", "react"],
      status: "wip",
      link: "https://github.com/AdderJMdev/MINI-GOCIO",
    },
    {
      id: "04",
      name: "MCBLoader",
      desc: "Simple app to load addons without limits and fast to Minecraft Bedrock.",
      tags: ["python"],
      status: "live",
      link: "https://modbay.org/mods/5831-mcbloader.html#download-links-section",
    },
  ],
};

const statusColor = {
  live: "#00ff41",
  wip: "#ffd700",
  experimental: "#ff6b35",
};

export default function Projects({ lang = "es" }) {
  const projects = projectsList[lang] || projectsList.es;

  const content = {
    es: {
      title: "proyectos destacados",
    },
    us: {
      title: "featured projects",
    },
  }[lang];

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <p className="section-label">02 // ls -la ./projects</p>
        <h2 className="section-title">{content.title}</h2>

        <div className="projects-grid">
          {projects.map((p) => (
            <a
              key={p.id}
              href={p.link}
              className="project-card"
              target="_blank"
              rel="noreferrer"
            >
              <div className="project-header">
                <span className="project-id">{p.id}</span>
                <span
                  className="project-status"
                  style={{ color: statusColor[p.status] }}
                >
                  [{p.status}]
                </span>
              </div>
              <h3 className="project-name">
                {p.name}
                <span className="cursor">_</span>
              </h3>
              <p className="project-desc">{p.desc}</p>
              <div className="project-tags">
                {p.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <span className="project-arrow">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

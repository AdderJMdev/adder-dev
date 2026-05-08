import "./About.css";

const metodologiasList = {
  es: [
    {
      icon: ">",
      label: "learn by building",
      desc: "Aprendo construyendo proyectos reales, rompiendo cosas y arreglándolas.",
    },
    {
      icon: ">",
      label: "creative dev",
      desc: "Combino intuición creativa con herramientas de IA para iterar rápido.",
    },
    {
      icon: ">",
      label: "linux first",
      desc: "Mi entorno de trabajo vive en la terminal. Minimalismo, control, velocidad.",
    },
    {
      icon: ">",
      label: "open source mind",
      desc: "Creo en compartir, colaborar y construir sobre hombros de gigantes.",
    },
  ],
  us: [
    {
      icon: ">",
      label: "learn by building",
      desc: "I learn by building real projects, breaking things and fixing them.",
    },
    {
      icon: ">",
      label: "creative dev",
      desc: "I combine creative intuition with AI tools to iterate fast.",
    },
    {
      icon: ">",
      label: "linux first",
      desc: "My workspace lives in the terminal. Minimalism, control, speed.",
    },
    {
      icon: ">",
      label: "open source mind",
      desc: "I believe in sharing, collaborating and building on the shoulders of giants.",
    },
  ],
};

export default function About({ lang = "es" }) {
  const metodologias = metodologiasList[lang] || metodologiasList.es;

  const content = {
    es: {
      title: "sobre mí",
      name: "nombre",
      role: "rol",
      location: "ubicación",
      status: "estado",
      statusValue: "disponible para proyectos ✓",
      bio: "Soy un desarrollador que ama construir cosas desde cero. Me muevo entre el backend, el frontend y las ideas raras de madrugada. Creo en la automatización, en Linux, y en que el mejor código es el que resuelve problemas reales.",
      methodsLabel: "// metodologías",
    },
    us: {
      title: "about me",
      name: "name",
      role: "role",
      location: "location",
      status: "status",
      statusValue: "available for projects ✓",
      bio: "I'm a developer who loves building things from scratch. I move between backend, frontend and weird late-night ideas. I believe in automation, Linux, and that the best code is the one that solves real problems.",
      methodsLabel: "// methodologies",
    },
  }[lang];

  return (
    <section id="about" className="section about">
      <div className="container">
        <p className="section-label">01 // whoami</p>
        <h2 className="section-title">{content.title}</h2>

        <div className="about-grid">
          <div className="about-bio">
            <div className="terminal-block">
              <div className="terminal-header">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green-d" />
                <span className="terminal-title">about.txt</span>
              </div>
              <div className="terminal-body">
                <p>
                  <span className="t-key">{content.name} </span>
                  <span className="t-val">Adder</span>
                </p>
                <p>
                  <span className="t-key">{content.role} </span>
                  <span className="t-val">Junior Developer / Software Engineer</span>
                </p>
                <p>
                  <span className="t-key">{content.location} </span>
                  <span className="t-val">latam</span>
                </p>
                <p>
                  <span className="t-key">{content.status} </span>
                  <span className="t-val green-text">
                    {content.statusValue}
                  </span>
                </p>
                <br />
                <p className="t-desc">{content.bio}</p>
              </div>
            </div>
          </div>

          <div className="about-methods">
            <p className="methods-label">{content.methodsLabel}</p>
            {metodologias.map((m, i) => (
              <div key={i} className="method-item">
                <span className="method-icon">{m.icon}</span>
                <div>
                  <p className="method-name">{m.label}</p>
                  <p className="method-desc">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

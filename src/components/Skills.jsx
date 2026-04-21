import "./Skills.css";

const skills = [
  { name: "html5", level: 90 },
  { name: "css", level: 85 },
  { name: "javascript", level: 70 },
  { name: "sqlite", level: 70 },
  { name: "plsql", level: 65 },
  { name: "mysql", level: 65 },
  { name: "python", level: 75 },
  { name: "java", level: 75 },
  { name: "rust", level: 60 },
  { name: "astro", level: 70 },
  { name: "react", level: 70 },
  { name: "node.js", level: 65 },
  { name: "tauri", level: 55 },
  { name: "kotlin", level: 55 },
];

export default function Skills({ lang = 'es' }) {
  const note = {
    es: "// aprendiendo continuamente — estos números cambian",
    us: "// continuous learning — these numbers change"
  }[lang];

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <p className="section-label">03 // cat skills.json</p>
        <h2 className="section-title">skills</h2>

        <div className="skills-list">
          {skills.map((s, i) => (
            <div
              key={s.name}
              className="skill-row"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <span className="skill-name">{s.name}</span>
              <div className="skill-bar-track">
                <div
                  className="skill-bar-fill"
                  style={{ "--w": `${s.level}%` }}
                />
              </div>
              <span className="skill-pct">{s.level}%</span>
            </div>
          ))}
        </div>

        <p className="skills-note">
          {note}
        </p>
      </div>
    </section>
  );
}

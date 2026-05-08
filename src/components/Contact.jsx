import { useState } from "react";
import "./Contact.css";

export default function Contact({ lang = "es", onQuoteClick }) {
  const [copied, setCopied] = useState(false);
  const email = "adderjm743@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const content = {
    es: {
      title: "contacto",
      quote: "cotizar precio",
      echo: "hablemos",
      response: "Estoy abierto a proyectos freelance, colaboraciones y oportunidades de trabajo. Si tienes una idea rara o un problema interesante, escríbeme.",
      copy: "[copiar]",
      copied: "[copiado ✓]",
      ariaCopy: "Copiar email",
      mailto: "→ abrir cliente de email",
      note: "// respuesta habitual: menos de 24h"
    },
    us: {
      title: "contact",
      quote: "get a quote",
      echo: "let's talk",
      response: "I'm open to freelance projects, collaborations and job opportunities. If you have a weird idea or an interesting problem, write to me.",
      copy: "[copy]",
      copied: "[copied ✓]",
      ariaCopy: "Copy email",
      mailto: "→ open email client",
      note: "// habitual response: less than 24h"
    }
  }[lang];

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <p className="section-label">05 // ping me</p>
        <div className="contact-header">
          <h2 className="section-title">{content.title}</h2>
          <button 
            className="quote-btn" 
            onClick={onQuoteClick}
            data-text={content.quote}
          >
            {content.quote}
          </button>
        </div>

        <div className="contact-card">
          <div className="terminal-header">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green-d" />
            <span className="terminal-title">contact.sh</span>
          </div>
          <div className="contact-body">
            <p className="contact-cmd">
              <span className="contact-prompt">$</span> echo "{content.echo}"
            </p>
            <p className="contact-response">
              {content.response}
            </p>
            <div className="contact-email-row">
              <span className="contact-prompt">$</span>
              <span className="contact-email">{email}</span>
              <button
                className={`copy-btn${copied ? " copied" : ""}`}
                onClick={handleCopy}
                aria-label={content.ariaCopy}
              >
                {copied ? content.copied : content.copy}
              </button>
            </div>
            <a href={`mailto:${email}`} className="contact-mailto">
              {content.mailto}
            </a>
          </div>
        </div>

        <p className="contact-note">{content.note}</p>
      </div>
    </section>
  );
}

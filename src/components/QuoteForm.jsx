import { useState } from "react";
import "./QuoteForm.css";

export default function QuoteForm({ product, lang = "es", onClose }) {
  const [name, setName] = useState("");
  const [inquiry, setInquiry] = useState("");

  const content = {
    es: {
      title: "detalles de cotización",
      nameLabel: "nombre / empresa:",
      productLabel: "producto:",
      inquiryLabel: "¿qué estás buscando?",
      sendWa: "[enviar vía whatsapp]",
      sendMail: "[enviar vía email]",
      cancel: "[cancelar]",
      placeholder: "tu nombre aquí...",
      inquiryPlaceholder: "cuéntame más sobre tu idea...",
      waText: (name, product, inquiry) => `Hola, mi nombre es ${name} y estoy interesado en ${product}. ${inquiry ? `\n\nDetalles del proyecto: ${inquiry}` : ""}\n\nMe gustaría recibir más información.`
    },
    us: {
      title: "quote details",
      nameLabel: "name / company:",
      productLabel: "product:",
      inquiryLabel: "what are you looking for?",
      sendWa: "[send via whatsapp]",
      sendMail: "[send via email]",
      cancel: "[cancel]",
      placeholder: "your name here...",
      inquiryPlaceholder: "tell me more about your idea...",
      waText: (name, product, inquiry) => `Hi, my name is ${name} and I am interested in ${product}. ${inquiry ? `\n\nProject details: ${inquiry}` : ""}\n\nI would like to receive more information.`
    }
  }[lang];

  const handleSendWhatsApp = () => {
    if (!name.trim()) return;
    const phone = "51924789158";
    const text = encodeURIComponent(content.waText(name, product, inquiry));
    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
  };

  const handleSendEmail = () => {
    if (!name.trim()) return;
    const email = "adderjm743@gmail.com";
    const subject = encodeURIComponent(`Cotización: ${product}`);
    const body = encodeURIComponent(content.waText(name, product, inquiry));
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="quote-form-overlay">
      <div className="quote-form-card">
        <div className="terminal-header">
          <span className="dot red" onClick={onClose} style={{ cursor: "pointer" }} />
          <span className="dot yellow" />
          <span className="dot green-d" />
          <span className="terminal-title">quote_request.sh</span>
        </div>
        <div className="quote-form-body">
          <h3 className="quote-form-title">{content.title}</h3>
          
          <div className="form-group">
            <label className="form-label">{content.nameLabel}</label>
            <input 
              type="text" 
              className="form-input" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={content.placeholder}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label">{content.productLabel}</label>
            <div className="form-product-val">{product}</div>
          </div>

          <div className="form-group">
            <label className="form-label">{content.inquiryLabel}</label>
            <textarea 
              className="form-input form-textarea" 
              value={inquiry}
              onChange={(e) => setInquiry(e.target.value)}
              placeholder={content.inquiryPlaceholder}
              rows={3}
            />
          </div>

          <div className="form-actions">
            <button 
                className="form-btn wa" 
                onClick={handleSendWhatsApp}
                disabled={!name.trim()}
            >
                {content.sendWa}
            </button>
            <button 
                className="form-btn mail" 
                onClick={handleSendEmail}
                disabled={!name.trim()}
            >
                {content.sendMail}
            </button>
            <button className="form-btn cancel" onClick={onClose}>
                {content.cancel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

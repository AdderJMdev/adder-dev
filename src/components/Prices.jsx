import { useState } from "react";
import "./Prices.css";
import QuoteForm from "./QuoteForm";

export default function Prices({ lang = "es", onBack }) {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const content = {
    es: {
      title: "cotizar precios",
      back: "[volver al portafolio]",
      quote: "Cotizar",
      sections: [
        {
          id: "landing",
          name: "Landing Page",
          image: "/adder-dev/landingpage.png",
          desc: "Una página diseñada para llamar la atención rápidamente y convertir visitantes en clientes, registros o contactos mediante un mensaje claro y visualmente atractivo.",
          features: [
            "Diseño moderno e impactante",
            "Botones de acción visibles",
            "Compatible con móviles",
            "Carga rápida",
            "Optimización SEO",
            "Formularios de contacto",
          ],
          price: "$45.99",
          detail: "[1 pagina, personalización a detalle, optimización y pocisionamiento en google]",
        },
        {
          id: "website",
          name: "Sitio Web",
          image: "/adder-dev/website.png",
          desc: "Un espacio digital profesional para mostrar información, servicios, productos o la identidad de una marca de forma organizada y accesible.",
          features: [
            "Varias secciones o páginas",
            "Diseño responsive",
            "Integración con redes sociales",
            "Seguridad HTTPS",
            "Navegación intuitiva",
            "Buena presencia en buscadores",
          ],
          price: "$84.99",
          detail: "[6 paginas (+3 dolares por pagina), diseño elegante (personalización negociable), optimización y posicionamiento en google]",
        },
        {
          id: "webapp",
          name: "App Web",
          image: "/adder-dev/webapp.png",
          desc: "Una aplicación que funciona desde el navegador y permite ofrecer herramientas, servicios o experiencias interactivas sin necesidad de instalar programas.",
          features: [
            "Interfaz dinámica e interactiva",
            "Sistema de usuarios",
            "Paneles o dashboards",
            "Conexión con APIs",
            "Datos en tiempo real",
            "Funciona en cualquier dispositivo",
          ],
          price: "$564.99",
          detail: "[diseño moderno, adaptabilidad a rubro de negocio, seguridad, optimización y posicionamiento en google. (precio general negociable)]",
        },
        {
          id: "desktop",
          name: "App de Escritorio",
          image: "/adder-dev/desktopapp.png",
          desc: "Un programa instalado directamente en la computadora, pensado para ofrecer mayor rendimiento, acceso al sistema y una experiencia más completa.",
          features: [
            "Alto rendimiento",
            "Acceso a archivos y hardware",
            "Funciona sin navegador",
            "Experiencia más fluida",
            "Notificaciones del sistema",
            "Disponible para Windows, Linux y macOS",
          ],
          price: "$249.99",
          detail: "[compatibilidad con windows, diseño moderno, adaptabilidad a rubro de negocio, seguridad, optimización, instalación en 5 dispostivos (+5 dolares por dispositivo)]",
        },
        {
          id: "mobile",
          name: "App Móvil",
          image: "/adder-dev/mobileapp.png",
          desc: "Una aplicación creada para smartphones y tablets, enfocada en ofrecer una experiencia rápida, intuitiva y optimizada para dispositivos móviles.",
          features: [
            "Diseño adaptado a móviles",
            "Notificaciones push",
            "Acceso a cámara y GPS",
            "Alto rendimiento",
            "Disponible en Android y iOS",
            "Experiencia táctil optimizada",
          ],
          price: "$259.99",
          detail: "[compatibilidad con android, diseño moderno, adaptabilidad a rubro de negocio, seguridad, optimización, instalación en 10 dispostivos (+2 dolares por dispositvo)]",
        },
      ],
      additional: "compatibilidad con mas dispostivos IOS, mac, linux precio adicional 50% precio original",
    },
    us: {
      title: "quote prices",
      back: "[back to portfolio]",
      quote: "Quote",
      sections: [
        {
          id: "landing",
          name: "Landing Page",
          image: "/adder-dev/landingpage.png",
          desc: "A page designed to quickly grab attention and convert visitors into customers, registrations or contacts through a clear and visually appealing message.",
          features: [
            "Modern and impactful design",
            "Visible action buttons",
            "Mobile compatible",
            "Fast loading",
            "SEO optimization",
            "Contact forms",
          ],
          price: "$45.99",
          detail: "[1 page, detailed customization, optimization and google ranking]",
        },
        {
          id: "website",
          name: "Web Site",
          image: "/adder-dev/website.png",
          desc: "A professional digital space to show information, services, products or the identity of a brand in an organized and accessible way.",
          features: [
            "Several sections or pages",
            "Responsive design",
            "Social media integration",
            "HTTPS security",
            "Intuitive navigation",
            "Good search engine presence",
          ],
          price: "$84.99",
          detail: "[6 pages (+$3 per page), elegant design (negotiable customization), optimization and google ranking]",
        },
        {
          id: "webapp",
          name: "Web App",
          image: "/adder-dev/webapp.png",
          desc: "An application that works from the browser and allows offering tools, services or interactive experiences without the need to install programs.",
          features: [
            "Dynamic and interactive interface",
            "User system",
            "Panels or dashboards",
            "API connection",
            "Real-time data",
            "Works on any device",
          ],
          price: "$564.99",
          detail: "[modern design, business adaptability, security, optimization and google ranking. (general price negotiable)]",
        },
        {
          id: "desktop",
          name: "Desktop App",
          image: "/adder-dev/desktopapp.png",
          desc: "A program installed directly on the computer, designed to offer higher performance, system access and a more complete experience.",
          features: [
            "High performance",
            "File and hardware access",
            "Works without browser",
            "Smoother experience",
            "System notifications",
            "Available for Windows, Linux and macOS",
          ],
          price: "$249.99",
          detail: "[windows compatibility, modern design, business adaptability, security, optimization, installation on 5 devices (+$5 per device)]",
        },
        {
          id: "mobile",
          name: "Mobile App",
          image: "/adder-dev/mobileapp.png",
          desc: "An application created for smartphones and tablets, focused on offering a fast, intuitive and optimized experience for mobile devices.",
          features: [
            "Design adapted to mobiles",
            "Push notifications",
            "Camera and GPS access",
            "High performance",
            "Available on Android and iOS",
            "Optimized touch experience",
          ],
          price: "$259.99",
          detail: "[android compatibility, modern design, business adaptability, security, optimization, installation on 10 devices (+$2 per device)]",
        },
      ],
      additional: "compatibility with more devices IOS, mac, linux additional price 50% original price",
    },
  }[lang];

  return (
    <section className="prices-page fade-in">
      <div className="container">
        <div className="prices-nav">
          <button className="back-link" onClick={onBack}>
            {content.back}
          </button>
        </div>
        
        <p className="section-label">06 // quote</p>
        <h2 className="section-title">{content.title}</h2>

        <div className="prices-grid">
          {content.sections.map((section) => (
            <div key={section.id} className="price-card">
              <div className="terminal-header">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green-d" />
                <span className="terminal-title">{section.id}.sh</span>
              </div>
              <div className="price-body">
                <h3 className="price-name">{section.name}</h3>
                <p className="price-desc">{section.desc}</p>
                {section.image && (
                  <img 
                    src={section.image} 
                    alt={section.name} 
                    className="price-image" 
                  />
                )}
                <ul className="price-features">
                  {section.features.map((f, i) => (
                    <li key={i}><span className="price-bullet">→</span> {f}</li>
                  ))}
                </ul>
                <div className="price-footer">
                  <div className="price-tag-row">
                    <button 
                      className="price-amount-btn"
                      onClick={() => setSelectedProduct(section.name)}
                      data-text={section.price}
                    >
                      {section.price}
                    </button>
                  </div>
                  <p className="price-detail">{section.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="prices-additional">{`// ${content.additional}`}</p>
      </div>

      {selectedProduct && (
        <QuoteForm 
          product={selectedProduct} 
          lang={lang} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </section>
  );
}

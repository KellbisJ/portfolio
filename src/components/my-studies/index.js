import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";

const STUDIES_CONTENT = [
  {
    title: {
      [LANGUAGES.SPANISH]: "Full Stack Developer con JavaScript",
      [LANGUAGES.ENGLISH]: "Full Stack Developer with JavaScript",
    },
    issuer: "Platzi",
    year: "2024",
    verificationUrl: "https://platzi.com/p/SalazarKellbis/ruta/100-javascript-full-stack/diploma/detalle/",
  },
  {
    title: {
      [LANGUAGES.SPANISH]: "Inglés Avanzado C1",
      [LANGUAGES.ENGLISH]: "Advanced English C1",
    },
    issuer: "Platzi",
    year: "2025",
    verificationUrl: "https://platzi.com/p/SalazarKellbis/ruta/8311-advanced-core/diploma/detalle/",
  },
  {
    title: {
      [LANGUAGES.SPANISH]: "JavaScript Para Backend",
      [LANGUAGES.ENGLISH]: "JavaScript for Backend",
    },
    issuer: "Platzi",
    year: "2024",
    verificationUrl: "https://platzi.com/p/SalazarKellbis/ruta/23278-backend-js/diploma/detalle/",
  },
  {
    title: {
      [LANGUAGES.SPANISH]: "Certificado de inglés EF SET",
      [LANGUAGES.ENGLISH]: "EF SET English Certificate",
    },
    issuer: "EF SET",
    year: "2025",
    verificationUrl: "https://cert.efset.org/fJy3EA",
  },
];

const TEXT = {
  heading: { es: "Certificaciones", en: "Certifications" },
  verify: { es: "Verificar", en: "Verify" },
};

const myStudiesContent = () => {
  const container = document.createElement("div");
  container.classList.add("content__certifications");

  const heading = document.createElement("h3");
  heading.classList.add("about__subheading");

  const list = document.createElement("ul");
  list.classList.add("cert-list");

  const render = (lang) => {
    const isEs = (lang || selectedLanguage) === LANGUAGES.SPANISH;
    heading.textContent = isEs ? TEXT.heading.es : TEXT.heading.en;
    list.innerHTML = "";

    STUDIES_CONTENT.forEach((item) => {
      const row = document.createElement("li");
      row.classList.add("cert-row");

      const yearEl = document.createElement("span");
      yearEl.classList.add("cert-row__year");
      yearEl.textContent = item.year;

      const titleEl = document.createElement("span");
      titleEl.classList.add("cert-row__title");
      titleEl.textContent = item.title[isEs ? LANGUAGES.SPANISH : LANGUAGES.ENGLISH];

      const issuerEl = document.createElement("span");
      issuerEl.classList.add("cert-row__issuer");
      issuerEl.textContent = item.issuer;

      const link = document.createElement("a");
      link.href = item.verificationUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.classList.add("cert-row__link");
      link.textContent = `${isEs ? TEXT.verify.es : TEXT.verify.en} ${item.issuer} →`;

      row.append(yearEl, titleEl, issuerEl, link);
      list.appendChild(row);
    });
  };

  render();
  languageEmitter.on("languageChanged", render);

  container.append(heading, list);

  return container;
};

export { myStudiesContent };

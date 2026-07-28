import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";

const STUDIES_CONTENT = [
  {
    title: {
      [LANGUAGES.SPANISH]: "Full Stack Developer con JavaScript",
      [LANGUAGES.ENGLISH]: "Full Stack Developer with JavaScript",
    },
    year: "2024",
    certificateUrl: "https://ik.imagekit.io/137/certifications/Screenshot%202025-03-30%20211007.png?updatedAt=1748398553977",
    studiesReferences: {
      platzi: "https://platzi.com/p/SalazarKellbis/ruta/100-javascript-full-stack/diploma/detalle/",
    },
  },
  {
    title: {
      [LANGUAGES.SPANISH]: "Inglés Avanzado C1",
      [LANGUAGES.ENGLISH]: "Advanced English C1",
    },
    year: "2025",
    certificateUrl: "https://ik.imagekit.io/137/certifications/ENG-C1.png?updatedAt=1748398554186",
    studiesReferences: {
      platzi: "https://platzi.com/p/SalazarKellbis/ruta/8311-advanced-core/diploma/detalle/",
    },
  },
  {
    title: {
      [LANGUAGES.SPANISH]: "JavaScript Para Backend",
      [LANGUAGES.ENGLISH]: "JavaScript For Backend",
    },
    year: "2024",
    certificateUrl: "https://ik.imagekit.io/137/certifications/Screenshot%202025-03-30%20212130.png?updatedAt=1748398556159",
    studiesReferences: {
      platzi: "https://platzi.com/p/SalazarKellbis/ruta/23278-backend-js/diploma/detalle/",
    },
  },
  {
    title: {
      [LANGUAGES.SPANISH]: "Certificado de inglés EF SET",
      [LANGUAGES.ENGLISH]: "EF SET English Certificate",
    },
    year: "2025",
    certificateUrl: "https://ik.imagekit.io/137/certifications/ef-set.png?updatedAt=1748452302343",
    studiesReferences: {
      efSet: "https://cert.efset.org/fJy3EA",
    },
  },
];

const myStudiesContent = () => {
  const CONTAINER = document.createElement("div");
  CONTAINER.classList.add("content__my__studies");

  const heading = document.createElement("h2");
  heading.classList.add("cartouche");

  const studiesGrid = document.createElement("div");
  studiesGrid.classList.add("studies-grid");

  const renderContentStudies = () => {
    heading.textContent =
      selectedLanguage === LANGUAGES.SPANISH
        ? "Títulos y Certificaciones"
        : "Education & Certifications";

    studiesGrid.innerHTML = "";

    STUDIES_CONTENT.forEach((item) => {
      const card = document.createElement("article");
      card.className = "study-card";

      // Background image layer
      const bgWrap = document.createElement("div");
      bgWrap.classList.add("study-card__bg");

      const bgImg = new Image();
      bgImg.src = item.certificateUrl;
      bgImg.alt = "";
      bgImg.loading = "lazy";
      bgWrap.appendChild(bgImg);

      // Warm overlay for document-like readability
      const overlay = document.createElement("div");
      overlay.classList.add("study-card__overlay");

      // Content layer
      const content = document.createElement("div");
      content.classList.add("study-card__content");

      // Year badge — prominent stamp
      const yearEl = document.createElement("span");
      yearEl.className = "study-card__year";
      yearEl.textContent = item.year;
      content.appendChild(yearEl);

      // Title
      const titleLabel = document.createElement("h3");
      titleLabel.textContent =
        typeof item.title === "object"
          ? item.title[selectedLanguage]
          : item.title;
      content.appendChild(titleLabel);

      // Verify links
      if (item.studiesReferences) {
        const refsWrap = document.createElement("div");
        refsWrap.className = "study-card__links";

        Object.entries(item.studiesReferences).forEach(([key, url]) => {
          const refLink = document.createElement("a");
          refLink.href = url;
          refLink.target = "_blank";
          refLink.rel = "noopener noreferrer";
          refLink.textContent = `Verify ${key.toUpperCase()} →`;
          refsWrap.appendChild(refLink);
        });

        content.appendChild(refsWrap);
      }

      card.appendChild(bgWrap);
      card.appendChild(overlay);
      card.appendChild(content);
      studiesGrid.appendChild(card);
    });
  };

  CONTAINER.appendChild(heading);
  CONTAINER.appendChild(studiesGrid);

  renderContentStudies();

  languageEmitter.on("languageChanged", renderContentStudies);

  return CONTAINER;
};

export { myStudiesContent };
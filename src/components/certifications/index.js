import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";
import { certifications } from "../../data/certifications.data.js";
import { createCard, resolveCover } from "../card/index.js";

const TEXT = {
  heading: { es: "Certificaciones", en: "Certifications" },
  verifyAt: { es: "Verificar en", en: "Verify at" },
};

const exhibitNumber = (index) => String(index + 1).padStart(2, "0");

const certificationsContent = () => {
  const container = document.createElement("div");
  container.classList.add("content__certifications");

  const heading = document.createElement("h2");
  heading.classList.add("cartouche");
  container.appendChild(heading);

  const grid = document.createElement("div");
  grid.classList.add("cert-grid");
  container.appendChild(grid);

  const render = (lang) => {
    const isEs = (lang || selectedLanguage) === LANGUAGES.SPANISH;
    const t = (key) => TEXT[key][isEs ? "es" : "en"];
    heading.textContent = t("heading");
    grid.innerHTML = "";

    certifications.forEach((certification, index) => {
      const title = isEs ? certification.titleEs : certification.titleEn;
      const number = exhibitNumber(index);

      const card = createCard({
        className: "cert-card",
        cover: resolveCover(certification.cover, isEs),
        plateText: number,
        meta: `${number} · ${certification.year} · ${certification.issuer}`,
        title,
        headingLevel: 3,
        summary: isEs
          ? certification.descriptionEs
          : certification.descriptionEn,
        footerLink: {
          href: certification.verificationUrl,
          label: `${t("verifyAt")} ${certification.issuer}`,
          suffix: ` — ${title}, ${certification.year}`,
          external: true,
        },
      });

      grid.appendChild(card);
    });
  };

  render();
  languageEmitter.on("languageChanged", render);

  return container;
};

export { certificationsContent };

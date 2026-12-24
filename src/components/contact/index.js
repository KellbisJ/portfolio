import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";
import { copyFieldText } from "../../utils/copy-field/index.js";
import { SITE } from "../../data/site.data.js";

const TEXT = {
  heading: { es: "Contacto", en: "Contact" },
  statement: {
    es: "¿Necesitas un proyecto web o quieres colaborar en investigación técnica? El correo es la forma más rápida de contactarme. Respondo con un siguiente paso claro y mi disponibilidad actual.",
    en: "Need a web project built, or want to collaborate on technical research? Email is the fastest way to reach me. I'll reply with a clear next step and my current availability.",
  },
  copyEmail: { es: "Copiar correo", en: "Copy email" },
  copied: { es: "¡Copiado!", en: "Copied!" },
  writeEmail: { es: "Escribir correo", en: "Write email" },
  opensNewTab: { es: " (se abre en una pestaña nueva)", en: " (opens in a new tab)" },
};

const contactContent = () => {
  const container = document.createElement("div");
  container.classList.add("content__contact");

  const heading = document.createElement("h2");
  heading.id = "section-contact-title";
  heading.classList.add("contact__headword", "rise");

  const statement = document.createElement("p");
  statement.classList.add("contact__line", "rise");

  const mailLink = document.createElement("a");
  mailLink.href = `mailto:${SITE.email}`;
  mailLink.textContent = SITE.email;
  mailLink.classList.add("contact__mail", "rise");

  const row = document.createElement("div");
  row.classList.add("contact__row", "rise");

  const copyButton = document.createElement("button");
  copyButton.type = "button";
  copyButton.classList.add("contact__action");

  const copiedText = document.createElement("span");
  copiedText.classList.add("contact__copied", "hidden");
  copiedText.setAttribute("aria-live", "polite");

  const hiddenInput = document.createElement("input");
  hiddenInput.type = "text";
  hiddenInput.value = SITE.email;
  hiddenInput.readOnly = true;
  hiddenInput.tabIndex = -1;
  hiddenInput.setAttribute("aria-hidden", "true");
  hiddenInput.style.position = "absolute";
  hiddenInput.style.left = "-9999px";

  copyButton.addEventListener("click", () => {
    copyFieldText(hiddenInput, copyButton, copiedText);
  });

  const githubLink = document.createElement("a");
  githubLink.href = SITE.githubUrl;
  githubLink.target = "_blank";
  githubLink.rel = "noopener noreferrer";
  githubLink.appendChild(document.createTextNode("GitHub"));
  const githubArrow = document.createElement("span");
  githubArrow.setAttribute("aria-hidden", "true");
  githubArrow.textContent = " ↗";
  githubLink.appendChild(githubArrow);
  const githubNote = document.createElement("span");
  githubNote.classList.add("visually-hidden");
  githubLink.appendChild(githubNote);

  const linkedInLink = document.createElement("a");
  linkedInLink.href = SITE.linkedInUrl;
  linkedInLink.target = "_blank";
  linkedInLink.rel = "noopener noreferrer";
  linkedInLink.appendChild(document.createTextNode("LinkedIn"));
  const linkedInArrow = document.createElement("span");
  linkedInArrow.setAttribute("aria-hidden", "true");
  linkedInArrow.textContent = " ↗";
  linkedInLink.appendChild(linkedInArrow);
  const linkedInNote = document.createElement("span");
  linkedInNote.classList.add("visually-hidden");
  linkedInLink.appendChild(linkedInNote);

  row.append(copyButton, copiedText, githubLink, linkedInLink, hiddenInput);
  container.append(heading, statement, mailLink, row);

  const render = (lang) => {
    const isEs = (lang || selectedLanguage) === LANGUAGES.SPANISH;
    const t = (key) => TEXT[key][isEs ? "es" : "en"];
    heading.textContent = t("heading");
    statement.textContent = t("statement");
    copyButton.textContent = t("copyEmail");
    copiedText.textContent = t("copied");
    mailLink.setAttribute("aria-label", `${t("writeEmail")}: ${SITE.email}`);
    githubNote.textContent = t("opensNewTab");
    linkedInNote.textContent = t("opensNewTab");
  };

  render();
  languageEmitter.on("languageChanged", render);

  return container;
};

export { contactContent };

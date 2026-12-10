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
};

const contactContent = () => {
  const container = document.createElement("div");
  container.classList.add("content__contact");

  const heading = document.createElement("h2");
  heading.classList.add("cartouche");

  const panel = document.createElement("div");
  panel.classList.add("contact__panel");

  const statement = document.createElement("p");
  statement.classList.add("contact__statement");

  const emailRow = document.createElement("div");
  emailRow.classList.add("contact__email-row");

  const mailLink = document.createElement("a");
  mailLink.href = `mailto:${SITE.email}`;
  mailLink.textContent = SITE.email;
  mailLink.classList.add("contact__email");

  const copyButton = document.createElement("button");
  copyButton.type = "button";
  copyButton.classList.add("hero-action", "hero-action--secondary");

  const copiedText = document.createElement("span");
  copiedText.classList.add("contact__copied", "hidden");
  copiedText.setAttribute("aria-live", "polite");

  const hiddenInput = document.createElement("input");
  hiddenInput.type = "text";
  hiddenInput.value = SITE.email;
  hiddenInput.readOnly = true;
  hiddenInput.tabIndex = -1;
  hiddenInput.setAttribute("aria-label", "Email address");
  hiddenInput.style.position = "absolute";
  hiddenInput.style.left = "-9999px";

  copyButton.addEventListener("click", () => {
    copyFieldText(hiddenInput, copyButton, copiedText);
  });

  emailRow.append(mailLink, copyButton, copiedText, hiddenInput);

  const linksRow = document.createElement("div");
  linksRow.classList.add("contact__links");

  const githubLink = document.createElement("a");
  githubLink.href = SITE.githubUrl;
  githubLink.target = "_blank";
  githubLink.rel = "noopener noreferrer";
  githubLink.classList.add("hero-action", "hero-action--secondary");

  const githubIcon = document.createElement("i");
  githubIcon.classList.add("fa-brands", "fa-github");
  githubIcon.setAttribute("aria-hidden", "true");
  githubLink.append(githubIcon, document.createTextNode(" GitHub"));

  linksRow.appendChild(githubLink);

  panel.append(statement, emailRow, linksRow);
  container.append(heading, panel);

  const render = (lang) => {
    const isEs = (lang || selectedLanguage) === LANGUAGES.SPANISH;
    const t = (key) => TEXT[key][isEs ? "es" : "en"];
    heading.textContent = t("heading");
    statement.textContent = t("statement");
    copyButton.textContent = t("copyEmail");
    copiedText.textContent = t("copied");
    mailLink.setAttribute("aria-label", `${t("writeEmail")}: ${SITE.email}`);
    githubLink.setAttribute(
      "aria-label",
      isEs ? "GitHub (se abre en una pestaña nueva)" : "GitHub (opens in a new tab)"
    );
  };

  render();
  languageEmitter.on("languageChanged", render);

  return container;
};

export { contactContent };

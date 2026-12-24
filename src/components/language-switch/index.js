import {
  LANGUAGES,
  selectedLanguage,
  setSelectedLanguage,
} from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";

const OPTIONS = [
  { code: "es", language: LANGUAGES.SPANISH, label: "ES", nameEs: "Español", nameEn: "Spanish" },
  { code: "en", language: LANGUAGES.ENGLISH, label: "EN", nameEs: "Inglés", nameEn: "English" },
];

const createLanguageSwitch = (className = "") => {
  const wrap = document.createElement("div");
  wrap.classList.add("lang-switch", ...className.split(" ").filter(Boolean));
  wrap.setAttribute("role", "group");

  const buttons = OPTIONS.map((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option.label;
    button.dataset.lang = option.code;
    button.addEventListener("click", () => {
      if (selectedLanguage !== option.language) {
        setSelectedLanguage(option.language);
      }
    });
    wrap.appendChild(button);
    return { button, option };
  });

  const render = (lang) => {
    const isEs = (lang || selectedLanguage) === LANGUAGES.SPANISH;
    wrap.setAttribute("aria-label", isEs ? "Idioma" : "Language");
    buttons.forEach(({ button, option }) => {
      const active = selectedLanguage === option.language;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
      button.setAttribute("aria-label", isEs ? option.nameEs : option.nameEn);
    });
  };

  render();
  languageEmitter.on("languageChanged", render);

  return wrap;
};

export { createLanguageSwitch };

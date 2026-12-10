import { languageEmitter } from "./eventEmitter.js";
import { runLanguageTransition } from "./transition.js";

const LANGUAGES = {
  SPANISH: "Español",
  ENGLISH: "English",
};

const LANGUAGE_STORAGE_KEY = "portfolio-language";

const languageCodeOf = (language) =>
  language === LANGUAGES.SPANISH ? "es" : "en";

const languageFromCode = (code) =>
  code === "es" ? LANGUAGES.SPANISH : code === "en" ? LANGUAGES.ENGLISH : null;

let selectedLanguage = LANGUAGES.SPANISH;

let storedLanguage = null;
try {
  storedLanguage = languageFromCode(localStorage.getItem(LANGUAGE_STORAGE_KEY));
} catch {
  storedLanguage = null;
}

// Auto-detect browser language on init when no stored choice exists
const browserLang = navigator.language || navigator.languages?.[0] || "";
if (storedLanguage) {
  selectedLanguage = storedLanguage;
} else if (browserLang.startsWith("en")) {
  selectedLanguage = LANGUAGES.ENGLISH;
}

document.documentElement.lang = languageCodeOf(selectedLanguage);

function setSelectedLanguage(newLanguage) {
  if (!Object.values(LANGUAGES).includes(newLanguage)) return;

  const swap = () => {
    selectedLanguage = newLanguage;
    document.documentElement.lang = languageCodeOf(newLanguage);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, languageCodeOf(newLanguage));
    } catch {
      // Storage unavailable; the in-memory choice still applies.
    }
    languageEmitter.emit("languageChanged", newLanguage);
  };

  // The sticky nav stays put as the control; only its labels crossfade.
  // Persisting sections (hero, content sections, footer) carry the motion,
  // so rebuilt innerHTML inside them does not interrupt the transition.
  runLanguageTransition(swap, {
    exitTargets: [
      ...document.querySelectorAll(
        "#main-content > .hero-header, #main-content > section, #main-content > footer"
      ),
    ],
    fadeTargets: [
      ...document.querySelectorAll(".nav-link__text, .lang-label"),
    ],
    toEnglish: newLanguage === LANGUAGES.ENGLISH,
  });
}

export { selectedLanguage, setSelectedLanguage, LANGUAGES, LANGUAGE_STORAGE_KEY };

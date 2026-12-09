import { languageEmitter } from "./eventEmitter.js";
import { barLoadingAnimation } from "../utils/bar-loading-animation/index.js";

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

let languageTimeout;

function setSelectedLanguage(newLanguage) {
  if (Object.values(LANGUAGES).includes(newLanguage)) {
    barLoadingAnimation();

    if (languageTimeout) {
      clearTimeout(languageTimeout);
    }

    languageTimeout = setTimeout(() => {
      selectedLanguage = newLanguage;
      try {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, languageCodeOf(newLanguage));
      } catch {
        // Storage unavailable; the in-memory choice still applies.
      }
      languageEmitter.emit("languageChanged", newLanguage);
    }, 250);
  }
}

export { selectedLanguage, setSelectedLanguage, LANGUAGES, LANGUAGE_STORAGE_KEY };

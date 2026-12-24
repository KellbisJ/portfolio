import { languageEmitter } from "./eventEmitter.js";
import { runLanguageTransition } from "./transition.js";
import {
  LANGUAGES,
  LANGUAGE_STORAGE_KEY,
  languageCodeOf,
  languageFromCode,
} from "./codes.js";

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

  // Pages mark the regions that carry the language motion with
  // data-lang-motion, so rebuilt innerHTML inside them does not interrupt
  // the transition. The sticky nav stays put; only its labels crossfade.
  runLanguageTransition(swap, {
    exitTargets: [...document.querySelectorAll("[data-lang-motion]")],
    fadeTargets: [...document.querySelectorAll(".nav-link__text")],
    toEnglish: newLanguage === LANGUAGES.ENGLISH,
  });
}

export { selectedLanguage, setSelectedLanguage, LANGUAGES, LANGUAGE_STORAGE_KEY };

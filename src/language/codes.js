// Pure constants — importable from Node (data files, build scripts) without DOM globals.
const LANGUAGES = {
  SPANISH: "Español",
  ENGLISH: "English",
};

const LANGUAGE_STORAGE_KEY = "portfolio-language";

const languageCodeOf = (language) =>
  language === LANGUAGES.SPANISH ? "es" : "en";

const languageFromCode = (code) =>
  code === "es" ? LANGUAGES.SPANISH : code === "en" ? LANGUAGES.ENGLISH : null;

export { LANGUAGES, LANGUAGE_STORAGE_KEY, languageCodeOf, languageFromCode };

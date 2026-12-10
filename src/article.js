import {
  LANGUAGES,
  LANGUAGE_STORAGE_KEY,
  selectedLanguage,
} from "./language/index.js";
import { SITE } from "./data/site.data.js";
import { runLanguageTransition } from "./language/transition.js";

// Static footers duplicate SITE as a no-JS fallback; keep them in sync.
document.querySelectorAll('.article-footer a[href^="mailto:"]').forEach((a) => {
  a.href = `mailto:${SITE.email}`;
  a.textContent = SITE.email;
});
document
  .querySelectorAll('.article-footer a[href="https://github.com/KellbisJ"]')
  .forEach((a) => {
    a.href = SITE.githubUrl;
  });

const sections = [...document.querySelectorAll("section[data-article-lang]")];
const toggles = [...document.querySelectorAll("[data-article-toggle]")];

if (sections.length) {
  const codeOf = (language) => (language === LANGUAGES.SPANISH ? "es" : "en");

  const resolveInitial = () => {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param === "es" || param === "en") return param;
    try {
      const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (stored === "es" || stored === "en") return stored;
    } catch {
      // Fall through to the language module's resolved choice.
    }
    return codeOf(selectedLanguage);
  };

  let currentCode = null;

  const apply = (code) => {
    currentCode = code;
    document.documentElement.dataset.articleLang = code;
    document.documentElement.lang = code;

    let activeTitle = "";
    sections.forEach((section) => {
      const active = section.dataset.articleLang === code;
      section.hidden = !active;
      if (active) {
        activeTitle = section.querySelector("h1")?.textContent.trim() || "";
        const description = section.dataset.description;
        const meta = document.querySelector('meta[name="description"]');
        if (description && meta) meta.setAttribute("content", description);
      }
    });

    if (activeTitle) document.title = `${activeTitle} — Kellbis Salazar`;

    toggles.forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.articleToggle === code)
      );
      button.classList.toggle("is-active", button.dataset.articleToggle === code);
    });

    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
    } catch {
      // Storage unavailable; the visible choice still applies.
    }

    const url = new URL(window.location.href);
    url.searchParams.set("lang", code);
    window.history.replaceState(null, "", url);
  };

  toggles.forEach((button) => {
    button.addEventListener("click", () => {
      const code = button.dataset.articleToggle;
      if (code === currentCode) {
        apply(code);
        return;
      }
      const visibleSection = sections.find(
        (section) => section.dataset.articleLang === currentCode
      );
      runLanguageTransition(
        () => {
          apply(code);
          // The clicked toggle hides with its section; land focus on the
          // same-language toggle in the incoming section.
          sections
            .find((section) => section.dataset.articleLang === code)
            ?.querySelector(`[data-article-toggle="${code}"]`)
            ?.focus({ preventScroll: true });
        },
        {
          exitTargets: visibleSection ? [visibleSection] : [],
          enterTargets: sections.filter(
            (section) => section.dataset.articleLang === code
          ),
          toEnglish: code === "en",
        }
      );
    });
  });

  apply(resolveInitial());
}

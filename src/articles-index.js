import "./styles/colors.css";
import "./styles/article.css";
import "./styles/card.css";
import { sortedArticles, articleCategories } from "./data/articles.data.js";
import { createCard, resolveCover } from "./components/card/index.js";
import { createLanguageSwitch } from "./components/language-switch/index.js";
import { LANGUAGES, selectedLanguage } from "./language/index.js";
import { languageEmitter } from "./language/eventEmitter.js";
import { SITE } from "./data/site.data.js";
import { formatArticleDate } from "./utils/format-date/index.js";

// Static footer duplicates SITE as a no-JS fallback; keep it in sync.
document.querySelectorAll('.article-footer a[href^="mailto:"]').forEach((a) => {
  a.href = `mailto:${SITE.email}`;
  a.textContent = SITE.email;
});
document
  .querySelectorAll('.article-footer a[href="https://github.com/KellbisJ"]')
  .forEach((a) => {
    a.href = SITE.githubUrl;
  });

const TEXT = {
  es: {
    heading: "Artículos",
    intro:
      "Investigación, notas de lectura y apuntes breves, en español y en inglés. Algunos informes vienen de sistemas privados y se publican sin código, credenciales ni parámetros. Elige una categoría aquí.",
    filterLabel: "Categoría de artículo",
    navAria: "Índice de artículos",
    navWork: "Trabajo",
    navContact: "Contacto",
    all: "Todos",
    read: "Leer artículo",
    about: " sobre",
    related: "Relacionado",
    showing: (shown, total) => `Mostrando ${shown} de ${total} artículos`,
  },
  en: {
    heading: "Articles",
    intro:
      "Research, reading notes, and short updates, in English and Spanish. Some reports come from private systems. Pick a category here.",
    filterLabel: "Article category",
    navAria: "Article index",
    navWork: "Work",
    navContact: "Contact",
    all: "All",
    read: "Read article",
    about: " about",
    related: "Related",
    showing: (shown, total) => `Showing ${shown} of ${total} articles`,
  },
};

const CATEGORY_LABELS = {
  research: { es: "Investigación", en: "Research" },
  books: { es: "Libros", en: "Books" },
  notes: { es: "Notas", en: "Notes" },
};

const categoryLabel = (category, isEs) =>
  CATEGORY_LABELS[category]?.[isEs ? "es" : "en"] ?? category;

const heading = document.getElementById("articles-heading");
const intro = document.getElementById("articles-intro");
const list = document.getElementById("articles-list");
const filter = document.getElementById("articles-filter");
const filterStatus = document.getElementById("articles-filter-status");

const presentCategories = articleCategories.filter((category) =>
  sortedArticles.some((article) => article.category === category)
);
sortedArticles.forEach((article) => {
  if (article.category && !presentCategories.includes(article.category)) {
    presentCategories.push(article.category);
  }
});

const filterButtons = [];
let activeCategory = "all";

const applyFilter = (category) => {
  activeCategory = category;
  const isEs = selectedLanguage === LANGUAGES.SPANISH;
  filterButtons.forEach((button) => {
    const isActive = button.dataset.category === category;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  let shown = 0;
  list.querySelectorAll(".article-card").forEach((card) => {
    const visible = category === "all" || card.dataset.category === category;
    card.hidden = !visible;
    if (visible) shown += 1;
  });
  filterStatus.textContent = TEXT[isEs ? "es" : "en"].showing(
    shown,
    sortedArticles.length
  );
};

const render = () => {
  const isEs = selectedLanguage === LANGUAGES.SPANISH;
  const text = isEs ? TEXT.es : TEXT.en;

  heading.textContent = text.heading;
  intro.textContent = text.intro;
  document.title = `${text.heading} — Kellbis Salazar`;
  document.documentElement.lang = isEs ? "es" : "en";
  filter.setAttribute("aria-label", text.filterLabel);

  const nav = document.querySelector(".article-nav");
  nav.setAttribute("aria-label", text.navAria);
  const [navWork, navContact] = nav.querySelectorAll(".nav-link__text");
  navWork.textContent = text.navWork;
  navContact.textContent = text.navContact;

  list.innerHTML = "";
  filter.innerHTML = "";
  filterButtons.length = 0;

  const base = import.meta.env.BASE_URL || "/";
  sortedArticles.forEach((article) => {
    const title = isEs ? article.titleEs : article.titleEn;
    const url = `${base}${article.url}?lang=${isEs ? "es" : "en"}`;

    const card = createCard({
      className: "article-card",
      cover: resolveCover(article.cover, isEs),
      plateText: article.date.slice(0, 4),
      meta: formatArticleDate(article.date, isEs),
      title,
      titleHref: url,
      headingLevel: 2,
      summary: isEs ? article.summaryEs : article.summaryEn,
      tags: isEs ? article.tagsEs : article.tagsEn,
      related: `${text.related}: ${article.relatedProject}`,
      footerLink: {
        href: url,
        label: text.read,
        suffix: `${text.about} ${title}`,
      },
    });

    card.dataset.category = article.category;
    list.appendChild(card);
  });

  ["all", ...presentCategories].forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent =
      category === "all" ? text.all : categoryLabel(category, isEs);
    button.dataset.category = category;
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => applyFilter(category));
    filter.appendChild(button);
    filterButtons.push(button);
  });

  applyFilter(activeCategory);
};

render();
languageEmitter.on("languageChanged", render);

document
  .querySelector(".article-header")
  .appendChild(createLanguageSwitch("article-lang-toggle"));
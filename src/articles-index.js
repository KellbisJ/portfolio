import "./styles/colors.css";
import "./styles/article.css";
import "./styles/card.css";
import { sortedArticles, articleCategories } from "./data/articles.data.js";
import { createCard, resolveCover } from "./components/card/index.js";
import { LANGUAGES, selectedLanguage } from "./language/index.js";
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

const isEs = selectedLanguage === LANGUAGES.SPANISH;

const CATEGORY_LABELS = {
  research: { es: "Investigación", en: "Research" },
  books: { es: "Libros", en: "Books" },
  notes: { es: "Notas", en: "Notes" },
};

const categoryLabel = (category) =>
  CATEGORY_LABELS[category]?.[isEs ? "es" : "en"] ?? category;

const heading = document.getElementById("articles-heading");
const intro = document.getElementById("articles-intro");
const list = document.getElementById("articles-list");

if (isEs) {
  heading.textContent = "Artículos";
  intro.textContent =
    "Investigación, notas de lectura y apuntes breves, en español y en inglés. Algunos informes vienen de sistemas privados y se publican sin código, credenciales ni parámetros. Elige una categoría aquí y usa el selector ES/EN en la página del artículo.";
  document.documentElement.lang = "es";
}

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
    related: `${isEs ? "Relacionado" : "Related"}: ${article.relatedProject}`,
    footerLink: {
      href: url,
      label: isEs ? "Leer artículo" : "Read article",
      suffix: `${isEs ? " sobre" : " about"} ${title}`,
    },
  });

  card.dataset.category = article.category;
  list.appendChild(card);
});

const filter = document.getElementById("articles-filter");
const filterStatus = document.getElementById("articles-filter-status");

if (isEs) filter.setAttribute("aria-label", "Categoría de artículo");

const shownText = (shown) =>
  isEs
    ? `Mostrando ${shown} de ${sortedArticles.length} artículos`
    : `Showing ${shown} of ${sortedArticles.length} articles`;

const presentCategories = articleCategories.filter((category) =>
  sortedArticles.some((article) => article.category === category)
);
sortedArticles.forEach((article) => {
  if (article.category && !presentCategories.includes(article.category)) {
    presentCategories.push(article.category);
  }
});

const filterButtons = [];
const applyFilter = (category, activeButton) => {
  filterButtons.forEach((button) => {
    const isActive = button === activeButton;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  let shown = 0;
  list.querySelectorAll(".article-card").forEach((card) => {
    const visible = category === "all" || card.dataset.category === category;
    card.hidden = !visible;
    if (visible) shown += 1;
  });
  filterStatus.textContent = shownText(shown);
};

["all", ...presentCategories].forEach((category) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent =
    category === "all" ? (isEs ? "Todos" : "All") : categoryLabel(category);
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => applyFilter(category, button));
  filter.appendChild(button);
  filterButtons.push(button);
});

if (filterButtons.length) {
  filterButtons[0].classList.add("is-active");
  filterButtons[0].setAttribute("aria-pressed", "true");
}
filterStatus.textContent = shownText(sortedArticles.length);

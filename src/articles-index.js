import "./styles/colors.css";
import "./styles/article.css";
import "./styles/card.css";
import { sortedArticles } from "./data/articles.data.js";
import { createCard, resolveCover } from "./components/card/index.js";
import { LANGUAGES, selectedLanguage } from "./language/index.js";
import { SITE } from "./data/site.data.js";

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

const heading = document.getElementById("articles-heading");
const intro = document.getElementById("articles-intro");
const list = document.getElementById("articles-list");

if (isEs) {
  heading.textContent = "Investigación";
  intro.textContent =
    "Informes técnicos de sistemas privados, publicados sin código, credenciales ni parámetros. Cada artículo está en español y en inglés; usa el selector ES/EN en la página del artículo.";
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
    meta: article.date,
    title,
    titleHref: url,
    headingLevel: 2,
    summary: isEs ? article.summaryEs : article.summaryEn,
    tags: article.tags,
    related: `${isEs ? "Relacionado" : "Related"}: ${article.relatedProject}`,
    footerLink: {
      href: url,
      label: isEs ? "Leer artículo" : "Read article",
      suffix: `${isEs ? " sobre" : " about"} ${title}`,
    },
  });

  list.appendChild(card);
});

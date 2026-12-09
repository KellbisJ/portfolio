import { sortedArticles } from "./data/articles.data.js";

const isEs = (navigator.language || "").startsWith("es");

const heading = document.getElementById("articles-heading");
const intro = document.getElementById("articles-intro");
const list = document.getElementById("articles-list");

if (isEs) {
  heading.textContent = "Investigación";
  intro.textContent =
    "Informes técnicos de sistemas privados, publicados sin código, credenciales ni parámetros. Cada artículo tiene un idioma principal, indicado en su tarjeta.";
  document.documentElement.lang = "es";
}

const base = import.meta.env.BASE_URL || "/";

sortedArticles.forEach((article) => {
  const card = document.createElement("article");
  card.classList.add("article-card");

  const meta = document.createElement("p");
  meta.classList.add("article-meta");
  meta.textContent = `${article.date} · ${article.primaryLanguage}`;

  const title = document.createElement("h2");
  const link = document.createElement("a");
  link.href = `${base}${article.url}`;
  link.textContent = isEs ? article.titleEs : article.titleEn;
  title.appendChild(link);

  const summary = document.createElement("p");
  summary.textContent = isEs ? article.summaryEs : article.summaryEn;

  const tags = document.createElement("ul");
  tags.classList.add("article-tags");
  article.tags.forEach((tag) => {
    const item = document.createElement("li");
    item.textContent = tag;
    tags.appendChild(item);
  });

  const related = document.createElement("p");
  related.textContent = `${isEs ? "Relacionado" : "Related"}: ${article.relatedProject}`;

  card.append(meta, title, summary, tags, related);
  list.appendChild(card);
});

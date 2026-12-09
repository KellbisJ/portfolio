import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";
import { sortedArticles } from "../../data/articles.data.js";
import { projectsMaterial } from "../projects/projects.data.js";

const TEXT = {
  heading: { es: "Investigación", en: "Research" },
  privateHeading: { es: "Sistemas privados / Informes públicos", en: "Private systems / Public reports" },
  latestHeading: { es: "Investigación reciente", en: "Latest research" },
  readReport: { es: "Leer informe", en: "Read report" },
  readArticle: { es: "Leer artículo", en: "Read article" },
  allResearch: { es: "Toda la investigación", en: "All research" },
  related: { es: "Relacionado", en: "Related" },
};

const privateProjects = projectsMaterial.filter(
  (project) => project.visibility === "private-report"
);

const resolveUrl = (url) => `${import.meta.env.BASE_URL || "/"}${url}`;

const researchContent = () => {
  const container = document.createElement("div");
  container.classList.add("content__research");

  const heading = document.createElement("h2");
  heading.classList.add("cartouche");
  container.appendChild(heading);

  const body = document.createElement("div");
  container.appendChild(body);

  const render = (lang) => {
    const isEs = (lang || selectedLanguage) === LANGUAGES.SPANISH;
    const t = (key) => TEXT[key][isEs ? "es" : "en"];
    heading.textContent = t("heading");
    body.innerHTML = "";

    const privateBlock = document.createElement("div");
    const privateHeading = document.createElement("h3");
    privateHeading.classList.add("research__subheading");
    privateHeading.textContent = t("privateHeading");
    privateBlock.appendChild(privateHeading);

    const privateList = document.createElement("div");
    privateList.classList.add("research-grid");

    privateProjects.forEach((project) => {
      const card = document.createElement("article");
      card.classList.add("research-card");

      const title = document.createElement("h4");
      title.textContent = project.title;

      const desc = document.createElement("p");
      desc.textContent = project.descriptions[isEs ? LANGUAGES.SPANISH : LANGUAGES.ENGLISH];

      card.append(title, desc);

      if (project.reportUrl) {
        const link = document.createElement("a");
        link.href = resolveUrl(project.reportUrl);
        link.classList.add("research-card__link");
        link.textContent = `${t("readReport")} →`;
        card.appendChild(link);
      }

      privateList.appendChild(card);
    });

    privateBlock.appendChild(privateList);
    body.appendChild(privateBlock);

    const latestBlock = document.createElement("div");
    const latestHeading = document.createElement("h3");
    latestHeading.classList.add("research__subheading");
    latestHeading.textContent = t("latestHeading");
    latestBlock.appendChild(latestHeading);

    const latestList = document.createElement("div");
    latestList.classList.add("research-grid");

    sortedArticles.slice(0, 3).forEach((article) => {
      const card = document.createElement("article");
      card.classList.add("research-card");

      const meta = document.createElement("p");
      meta.classList.add("research-card__meta");
      meta.textContent = `${article.date} · ${article.primaryLanguage}`;

      const title = document.createElement("h4");
      const titleLink = document.createElement("a");
      titleLink.href = resolveUrl(article.url);
      titleLink.textContent = isEs ? article.titleEs : article.titleEn;
      title.appendChild(titleLink);

      const summary = document.createElement("p");
      summary.textContent = isEs ? article.summaryEs : article.summaryEn;

      const tags = document.createElement("p");
      tags.classList.add("research-card__tags");
      tags.textContent = article.tags.join(" · ");

      const related = document.createElement("p");
      related.classList.add("research-card__related");
      related.textContent = `${t("related")}: ${article.relatedProject}`;

      const link = document.createElement("a");
      link.href = resolveUrl(article.url);
      link.classList.add("research-card__link");
      link.textContent = `${t("readArticle")} →`;

      card.append(meta, title, summary, tags, related, link);
      latestList.appendChild(card);
    });

    const allLink = document.createElement("a");
    allLink.href = resolveUrl("articles/");
    allLink.classList.add("research__all");
    allLink.textContent = `${t("allResearch")} →`;

    latestBlock.append(latestList, allLink);
    body.appendChild(latestBlock);
  };

  render();

  languageEmitter.on("languageChanged", render);

  return container;
};

export { researchContent };

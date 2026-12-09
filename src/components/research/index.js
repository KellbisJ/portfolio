import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";
import { articles, sortedArticles } from "../../data/articles.data.js";
import { projectsMaterial } from "../projects/projects.data.js";
import { createCard, resolveCover } from "../card/index.js";

const TEXT = {
  heading: { es: "Investigación", en: "Research" },
  privateHeading: { es: "Sistemas privados / Informes públicos", en: "Private systems / Public reports" },
  latestHeading: { es: "Investigación reciente", en: "Latest research" },
  readReport: { es: "Leer informe", en: "Read report" },
  readArticle: { es: "Leer artículo", en: "Read article" },
  allResearch: { es: "Toda la investigación", en: "All research" },
  related: { es: "Relacionado", en: "Related" },
  privateSystem: { es: "Sistema privado", en: "Private system" },
  privateReport: { es: "Informe privado", en: "Private report" },
};

const privateProjects = projectsMaterial.filter(
  (project) => project.visibility === "private-report"
);

const resolveUrl = (url) => `${import.meta.env.BASE_URL || "/"}${url}`;

const articlePlateText = (article) => article.date.slice(0, 4);

const withLang = (url, isEs) => `${url}?lang=${isEs ? "es" : "en"}`;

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
      const matchedArticle = articles.find(
        (article) => article.url === project.reportUrl
      );

      const card = createCard({
        className: "research-card",
        cover: resolveCover(matchedArticle?.cover, isEs),
        plateText: matchedArticle
          ? articlePlateText(matchedArticle)
          : t("privateReport"),
        meta: matchedArticle ? matchedArticle.date : t("privateSystem"),
        title: project.title,
        headingLevel: 4,
        summary:
          project.descriptions[isEs ? LANGUAGES.SPANISH : LANGUAGES.ENGLISH],
        footerLink: project.reportUrl
          ? {
              href: withLang(resolveUrl(project.reportUrl), isEs),
              label: t("readReport"),
              suffix: `${isEs ? " sobre" : " about"} ${project.title}`,
            }
          : null,
      });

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
      const title = isEs ? article.titleEs : article.titleEn;
      const url = withLang(resolveUrl(article.url), isEs);

      const card = createCard({
        className: "research-card",
        cover: resolveCover(article.cover, isEs),
        plateText: articlePlateText(article),
        meta: article.date,
        title,
        titleHref: url,
        headingLevel: 4,
        summary: isEs ? article.summaryEs : article.summaryEn,
        tags: article.tags,
        related: `${t("related")}: ${article.relatedProject}`,
        footerLink: {
          href: url,
          label: t("readArticle"),
          suffix: `${isEs ? " sobre" : " about"} ${title}`,
        },
      });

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

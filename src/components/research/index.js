import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";
import { sortedArticles } from "../../data/articles.data.js";
import { projectsMaterial } from "../projects/projects.data.js";
import { createCard, resolveCover } from "../card/index.js";
import { formatArticleDate } from "../../utils/format-date/index.js";

const TEXT = {
  related: { es: "Relacionado", en: "Related" },
  readArticle: { es: "Leer artículo", en: "Read article" },
  allArticles: { es: "Todos los artículos", en: "All articles" },
  articleSingular: { es: "artículo", en: "article" },
  articlePlural: { es: "artículos", en: "articles" },
  note: {
    es: "Investigación, notas de lectura y apuntes breves, en español y en inglés. Filtra por categoría en el índice.",
    en: "Research, reading notes, and short updates, in English and Spanish. Filter by category in the index.",
  },
  privateSystem: { es: "Sistema privado", en: "Private system" },
};

const privateProjects = projectsMaterial.filter(
  (project) => project.visibility === "private-report"
);

const resolveUrl = (url) => `${import.meta.env.BASE_URL || "/"}${url}`;

const researchContent = () => {
  const container = document.createElement("div");
  container.classList.add("research");

  const feature = document.createElement("div");
  feature.classList.add("research__feature");

  const aside = document.createElement("aside");
  aside.classList.add("research__aside", "rise");

  const count = document.createElement("p");
  count.classList.add("research__count");

  const note = document.createElement("p");
  note.classList.add("research__note");

  const system = document.createElement("div");
  system.classList.add("research__system");
  system.hidden = true;

  const allLink = document.createElement("a");
  allLink.classList.add("research__all");

  aside.append(count, note, system, allLink);
  container.append(feature, aside);

  const render = (lang) => {
    const isEs = (lang || selectedLanguage) === LANGUAGES.SPANISH;
    const langKey = isEs ? LANGUAGES.SPANISH : LANGUAGES.ENGLISH;
    const t = (key) => TEXT[key][isEs ? "es" : "en"];

    feature.innerHTML = "";
    system.innerHTML = "";
    system.hidden = true;

    const latest = sortedArticles[0];
    if (latest) {
      const title = isEs ? latest.titleEs : latest.titleEn;
      const url = `${resolveUrl(latest.url)}?lang=${isEs ? "es" : "en"}`;

      const card = createCard({
        className: "article-card research__card rise",
        cover: resolveCover(latest.cover, isEs),
        plateText: latest.date.slice(0, 4),
        meta: formatArticleDate(latest.date, isEs),
        title,
        titleHref: url,
        headingLevel: 3,
        summary: isEs ? latest.summaryEs : latest.summaryEn,
        tags: isEs ? latest.tagsEs : latest.tagsEn,
        related: `${t("related")}: ${latest.relatedProject}`,
        footerLink: {
          href: url,
          label: t("readArticle"),
          suffix: `${isEs ? " sobre" : " about"} ${title}`,
        },
      });
      feature.appendChild(card);

      const project = privateProjects.find(
        (candidate) => candidate.reportUrl === latest.url
      );
      if (project) {
        system.hidden = false;

        const systemLabel = document.createElement("p");
        systemLabel.classList.add("research__system-label");
        systemLabel.textContent = t("privateSystem");

        const systemTitle = document.createElement("h3");
        systemTitle.classList.add("research__system-title");
        systemTitle.textContent = project.title;

        const systemDescription = document.createElement("p");
        systemDescription.classList.add("research__system-desc");
        systemDescription.textContent =
          project.descriptions?.[langKey] || "";

        system.append(systemLabel, systemTitle, systemDescription);
      }
    }

    const articleWord =
      sortedArticles.length === 1 ? t("articleSingular") : t("articlePlural");
    count.textContent = `${sortedArticles.length} ${articleWord}`;
    note.textContent = t("note");
    allLink.href = resolveUrl("articles/");
    allLink.textContent = `${t("allArticles")} →`;
  };

  render();
  languageEmitter.on("languageChanged", render);

  return container;
};

export { researchContent };

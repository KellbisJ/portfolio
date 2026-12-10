import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";
import { articles, sortedArticles } from "../../data/articles.data.js";
import { projectsMaterial } from "../projects/projects.data.js";
import { resolveCover } from "../card/index.js";

const TEXT = {
  heading: { es: "Artículos", en: "Articles" },
  privateHeading: { es: "Últimos escritos, incluidos informes de sistemas privados", en: "Latest writing, including reports from private systems" },
  readArticle: { es: "Leer artículo", en: "Read article" },
  allArticles: { es: "Todos los artículos", en: "All articles" },
  related: { es: "Relacionado", en: "Related" },
  privateSystem: { es: "Sistema privado", en: "Private system" },
  privateReport: { es: "Informe privado", en: "Private report" },
  articles: { es: "artículos", en: "articles" },
};

const CATEGORY_LABELS = {
  research: { es: "Investigación", en: "Research" },
  books: { es: "Libros", en: "Books" },
  notes: { es: "Notas", en: "Notes" },
};

const privateProjects = projectsMaterial.filter(
  (project) => project.visibility === "private-report"
);

const resolveUrl = (url) => `${import.meta.env.BASE_URL || "/"}${url}`;

const withLang = (url, isEs) => `${url}?lang=${isEs ? "es" : "en"}`;

const researchContent = () => {
  const container = document.createElement("div");
  container.classList.add("content__research");

  const head = document.createElement("header");
  head.classList.add("research__head");

  const heading = document.createElement("h2");
  heading.classList.add("research__heading");
  head.appendChild(heading);

  const headMeta = document.createElement("p");
  headMeta.classList.add("research__headmeta");
  head.appendChild(headMeta);

  container.appendChild(head);

  const body = document.createElement("div");
  container.appendChild(body);

  const render = (lang) => {
    const isEs = (lang || selectedLanguage) === LANGUAGES.SPANISH;
    const langKey = isEs ? LANGUAGES.SPANISH : LANGUAGES.ENGLISH;
    const t = (key) => TEXT[key][isEs ? "es" : "en"];
    const categoryLabel = (category) =>
      CATEGORY_LABELS[category]?.[isEs ? "es" : "en"] ?? category;
    heading.textContent = t("heading");
    headMeta.textContent = t("privateHeading");
    body.innerHTML = "";

    const entries = document.createElement("div");
    entries.classList.add("research__entries");

    const appendEntry = ({ article, project, coverArticle }) => {
      const entry = document.createElement("article");
      entry.classList.add("research-entry");

      const date = document.createElement("p");
      date.classList.add("research-entry__date");
      const coverSource = article || coverArticle;
      if (coverSource) {
        date.appendChild(document.createTextNode(coverSource.date.slice(5)));
        const year = document.createElement("small");
        year.textContent = coverSource.date.slice(0, 4);
        date.appendChild(year);
      } else {
        date.textContent = t("privateSystem");
      }
      entry.appendChild(date);

      if (project) {
        const systemFacet = document.createElement("div");
        systemFacet.classList.add("research-entry__facet");

        const systemLabel = document.createElement("p");
        systemLabel.classList.add("research-entry__label");
        systemLabel.textContent = t("privateSystem");
        systemFacet.appendChild(systemLabel);

        const systemTitle = document.createElement("h3");
        systemTitle.classList.add("research-entry__sys");
        systemTitle.textContent = project.title;
        systemFacet.appendChild(systemTitle);

        const systemSummary = document.createElement("p");
        systemSummary.classList.add("research-entry__summary");
        systemSummary.textContent = project.descriptions[langKey];
        systemFacet.appendChild(systemSummary);

        entry.appendChild(systemFacet);
      }

      if (article) {
        const reportFacet = document.createElement("div");
        reportFacet.classList.add("research-entry__facet", "research-entry__facet--report");
        if (!project) reportFacet.classList.add("research-entry__facet--report-only");

        const cover = resolveCover(article.cover, isEs);
        if (cover?.src) {
          const media = document.createElement("img");
          media.classList.add("research-entry__media");
          media.src = cover.src;
          media.alt = cover.alt || "";
          if (cover.width) media.width = cover.width;
          if (cover.height) media.height = cover.height;
          media.loading = "lazy";
          media.decoding = "async";
          reportFacet.appendChild(media);
        }

        const reportLabel = document.createElement("p");
        reportLabel.classList.add("research-entry__label");
        reportLabel.textContent = categoryLabel(article.category);
        reportFacet.appendChild(reportLabel);

        const url = withLang(resolveUrl(article.url), isEs);
        const reportTitle = document.createElement("h3");
        reportTitle.classList.add("research-entry__report-title");
        const reportLink = document.createElement("a");
        reportLink.href = url;
        reportLink.textContent = isEs ? article.titleEs : article.titleEn;
        reportTitle.appendChild(reportLink);
        reportFacet.appendChild(reportTitle);

        const reportSummary = document.createElement("p");
        reportSummary.classList.add("research-entry__summary");
        reportSummary.textContent = isEs ? article.summaryEs : article.summaryEn;
        reportFacet.appendChild(reportSummary);

        const articleTags = isEs ? article.tagsEs : article.tagsEn;
        if (articleTags?.length) {
          const tagList = document.createElement("ul");
          tagList.classList.add("card__tags");
          articleTags.forEach((tag) => {
            const item = document.createElement("li");
            item.textContent = tag;
            tagList.appendChild(item);
          });
          reportFacet.appendChild(tagList);
        }

        const related = document.createElement("p");
        related.classList.add("card__related");
        related.textContent = `${t("related")}: ${article.relatedProject}`;
        reportFacet.appendChild(related);

        const link = document.createElement("a");
        link.classList.add("research-entry__pill");
        link.href = url;
        link.appendChild(document.createTextNode(t("readArticle")));
        const suffix = document.createElement("span");
        suffix.classList.add("visually-hidden");
        suffix.textContent = `${isEs ? " sobre" : " about"} ${project ? project.title : (isEs ? article.titleEs : article.titleEn)}`;
        link.appendChild(suffix);
        link.appendChild(document.createTextNode(" →"));
        reportFacet.appendChild(link);

        entry.appendChild(reportFacet);
      } else if (project?.reportUrl) {
        const systemFacet = entry.querySelector(".research-entry__facet");
        const link = document.createElement("a");
        link.classList.add("research-entry__pill");
        link.href = withLang(resolveUrl(project.reportUrl), isEs);
        link.appendChild(document.createTextNode(t("readArticle")));
        const suffix = document.createElement("span");
        suffix.classList.add("visually-hidden");
        suffix.textContent = `${isEs ? " sobre" : " about"} ${project.title}`;
        link.appendChild(suffix);
        link.appendChild(document.createTextNode(" →"));
        systemFacet.appendChild(link);
      }

      entries.appendChild(entry);
    };

    const latestArticles = sortedArticles.slice(0, 3);
    latestArticles.forEach((article) => {
      const project = privateProjects.find(
        (candidate) => candidate.reportUrl === article.url
      );
      appendEntry({ article, project, coverArticle: article });
    });

    privateProjects
      .filter(
        (project) =>
          !latestArticles.some((article) => article.url === project.reportUrl)
      )
      .forEach((project) => {
        const coverArticle = articles.find(
          (article) => article.url === project.reportUrl
        );
        appendEntry({ article: null, project, coverArticle });
      });

    body.appendChild(entries);

    const footer = document.createElement("div");
    footer.classList.add("research__footer");

    const count = document.createElement("p");
    count.classList.add("research__count");
    count.textContent = `${sortedArticles.length} ${t("articles")}`;
    footer.appendChild(count);

    const allLink = document.createElement("a");
    allLink.href = resolveUrl("articles/");
    allLink.classList.add("research__all");
    allLink.textContent = `${t("allArticles")} →`;
    footer.appendChild(allLink);

    body.appendChild(footer);
  };

  render();

  languageEmitter.on("languageChanged", render);

  return container;
};

export { researchContent };

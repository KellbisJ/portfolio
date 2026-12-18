import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";
import { projectsMaterial } from "./projects.data.js";

const TEXT = {
  live: { es: "Ver proyecto", en: "Live" },
  code: { es: "Código", en: "Code" },
  opensNewTab: { es: " (se abre en una pestaña nueva)", en: " (opens in a new tab)" },
  screenshot: { es: "vista del proyecto", en: "project view" },
};

const publicProjects = projectsMaterial.filter(
  (project) => project.visibility !== "private-report"
);

const projectsContent = () => {
  const container = document.createElement("div");
  container.classList.add("work__list");

  const render = (lang) => {
    const isEs = (lang || selectedLanguage) === LANGUAGES.SPANISH;
    const langKey = isEs ? LANGUAGES.SPANISH : LANGUAGES.ENGLISH;
    const t = (key) => TEXT[key][isEs ? "es" : "en"];

    container.innerHTML = "";

    publicProjects.forEach((project, index) => {
      const article = document.createElement("article");
      article.classList.add("project", "rise");

      const number = document.createElement("span");
      number.classList.add("project__no");
      number.textContent = String(index + 1).padStart(2, "0");

      const body = document.createElement("div");
      body.classList.add("project__body");

      const title = document.createElement("h3");
      title.classList.add("project__name");
      title.textContent = project.title;

      const description = document.createElement("p");
      description.classList.add("project__desc");
      description.textContent =
        project.outcome?.[langKey] || project.descriptions?.[langKey] || "";

      const stack = document.createElement("p");
      stack.classList.add("project__stack");
      stack.textContent = Object.keys(project.technologies || {}).join(" · ");

      const links = document.createElement("div");
      links.classList.add("project__links");

      const appendLink = (href, label) => {
        const link = document.createElement("a");
        link.href = href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.appendChild(document.createTextNode(label));
        const arrow = document.createElement("span");
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = " ↗";
        link.appendChild(arrow);
        const note = document.createElement("span");
        note.classList.add("visually-hidden");
        note.textContent = t("opensNewTab");
        link.appendChild(note);
        links.appendChild(link);
      };

      if (project.projectUrl) appendLink(project.projectUrl, t("live"));
      if (project.repositoryUrl) appendLink(project.repositoryUrl, t("code"));

      body.append(title, description, stack, links);

      const media = document.createElement("div");
      media.classList.add("project__media");

      const image = new Image();
      const src = project.imageBackground || project.imageCard || "";
      image.src = src;
      if (src.includes("ik.imagekit.io")) {
        image.srcset = `${src}&tr=w-480 480w, ${src}&tr=w-800 800w, ${src}&tr=w-1200 1200w`;
        image.sizes = "(max-width: 900px) 100vw, 220px";
      }
      image.alt = `${project.title} — ${t("screenshot")}`;
      image.loading = "lazy";
      image.decoding = "async";
      image.width = 800;
      image.height = 500;
      media.appendChild(image);

      article.append(number, body, media);
      container.appendChild(article);
    });
  };

  render();
  languageEmitter.on("languageChanged", render);

  return container;
};

export { projectsContent };

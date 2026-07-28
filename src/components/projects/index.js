import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";
import { projectsMaterial } from "./projects.data.js";

const projectsContent = () => {
  const CONTENT_PROJECTS = document.createElement("div");
  CONTENT_PROJECTS.classList.add("content__projects");

  const sectionHeading = document.createElement("h2");
  sectionHeading.classList.add("cartouche");
  CONTENT_PROJECTS.appendChild(sectionHeading);

  const projectsGrid = document.createElement("div");
  projectsGrid.classList.add("projects-grid");
  CONTENT_PROJECTS.appendChild(projectsGrid);

  const createProjectElements = () => {
    projectsGrid.innerHTML = "";
    sectionHeading.textContent = selectedLanguage === LANGUAGES.SPANISH ? "Proyectos" : "Projects";

    projectsMaterial.forEach((project) => {
      const card = document.createElement("article");
      card.classList.add("project-card");
      card.style.backgroundColor = project.bgColor || "var(--color-ground)";

      // Background image layer
      const bgWrap = document.createElement("div");
      bgWrap.classList.add("project-card__bg");

      const bgImg = new Image();
      bgImg.src = project.imageBackground || project.imageCard || "";
      bgImg.alt = "";
      bgImg.loading = "lazy";
      bgWrap.appendChild(bgImg);

      // Dark overlay for text readability
      const overlay = document.createElement("div");
      overlay.classList.add("project-card__overlay");

      // Content layer
      const content = document.createElement("div");
      content.classList.add("project-card__content");

      // Header
      const header = document.createElement("div");
      header.classList.add("project-card__header");
      const title = document.createElement("h3");
      title.textContent = project.title;
      header.appendChild(title);

      // Description
      const desc = document.createElement("div");
      desc.classList.add("project-card__desc");
      const descP = document.createElement("p");
      descP.textContent = project.descriptions[selectedLanguage];
      desc.appendChild(descP);

      // Tech stack
      const techWrap = document.createElement("div");
      techWrap.classList.add("project-card__tech");

      Object.keys(project.technologies).forEach((tech) => {
        const tag = document.createElement("span");
        tag.textContent = tech;
        techWrap.appendChild(tag);
      });

      // Links
      const linksWrap = document.createElement("div");
      linksWrap.classList.add("project-card__links");

      if (project.projectUrl) {
        const liveLink = document.createElement("a");
        liveLink.href = project.projectUrl;
        liveLink.target = "_blank";
        liveLink.rel = "noopener noreferrer";
        const liveIcon = document.createElement("i");
        liveIcon.className = "fa-solid fa-arrow-up-right-from-square";
        liveLink.appendChild(liveIcon);
        liveLink.append(` ${selectedLanguage === LANGUAGES.SPANISH ? "Ver proyecto" : "Live"}`);
        linksWrap.appendChild(liveLink);
      }

      if (project.repositoryUrl) {
        const codeLink = document.createElement("a");
        codeLink.href = project.repositoryUrl;
        codeLink.target = "_blank";
        codeLink.rel = "noopener noreferrer";
        const codeIcon = document.createElement("i");
        codeIcon.className = "fa-solid fa-file-code";
        codeLink.appendChild(codeIcon);
        codeLink.append(" Code");
        linksWrap.appendChild(codeLink);
      }

      content.appendChild(header);
      content.appendChild(desc);
      content.appendChild(techWrap);
      content.appendChild(linksWrap);

      card.appendChild(bgWrap);
      card.appendChild(overlay);
      card.appendChild(content);
      projectsGrid.appendChild(card);
    });
  };

  createProjectElements();

  languageEmitter.on("languageChanged", createProjectElements);

  return CONTENT_PROJECTS;
};

export { projectsContent };

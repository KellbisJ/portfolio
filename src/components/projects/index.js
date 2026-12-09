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
    sectionHeading.textContent = selectedLanguage === LANGUAGES.SPANISH ? "Trabajo seleccionado" : "Selected Work";

    projectsMaterial
      .filter((project) => project.visibility !== "private-report")
      .forEach((project) => {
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

      // Role and outcome
      const metaWrap = document.createElement("div");
      metaWrap.classList.add("project-card__meta");

      if (project.role) {
        const roleP = document.createElement("p");
        roleP.classList.add("project-card__role");
        roleP.textContent = project.role[selectedLanguage];
        metaWrap.appendChild(roleP);
      }

      if (project.outcome) {
        const outcomeP = document.createElement("p");
        outcomeP.classList.add("project-card__outcome");
        outcomeP.textContent = project.outcome[selectedLanguage];
        metaWrap.appendChild(outcomeP);
      }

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

      if (project.reportUrl || project.caseStudyUrl) {
        const reportLink = document.createElement("a");
        reportLink.href = `${import.meta.env.BASE_URL || "/"}${project.reportUrl || project.caseStudyUrl}`;
        const reportIcon = document.createElement("i");
        reportIcon.className = "fa-solid fa-file-lines";
        reportLink.appendChild(reportIcon);
        reportLink.append(` ${selectedLanguage === LANGUAGES.SPANISH ? "Leer informe" : "Read report"}`);
        linksWrap.appendChild(reportLink);
      }

      content.appendChild(header);
      content.appendChild(desc);
      if (metaWrap.hasChildNodes()) content.appendChild(metaWrap);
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

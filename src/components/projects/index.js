import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";
import { projectsMaterial } from "./projects.data.js";

const projectsContent = () => {
  const CONTENT_PROJECTS = document.createElement("div");
  CONTENT_PROJECTS.classList.add("content__projects");

  const sectionHeading = document.createElement("h2");
  sectionHeading.classList.add("cartouche");
  CONTENT_PROJECTS.appendChild(sectionHeading);

  const shelf = document.createElement("div");
  shelf.classList.add("project-shelf");
  shelf.setAttribute("role", "region");
  shelf.tabIndex = 0;
  CONTENT_PROJECTS.appendChild(shelf);

  const createProjectElements = () => {
    shelf.innerHTML = "";
    const headingText =
      selectedLanguage === LANGUAGES.SPANISH ? "Trabajo seleccionado" : "Selected Work";
    sectionHeading.textContent = headingText;
    shelf.setAttribute("aria-label", headingText);

    projectsMaterial
      .filter((project) => project.visibility !== "private-report")
      .forEach((project) => {
      const poster = document.createElement("article");
      poster.classList.add("project-poster");
      poster.style.backgroundColor = project.bgColor || "var(--color-ground)";

      const bgWrap = document.createElement("div");
      bgWrap.classList.add("project-poster__bg");

      const bgImg = new Image();
      const bgSrc = project.imageBackground || project.imageCard || "";
      bgImg.src = bgSrc;
      if (bgSrc.includes("ik.imagekit.io")) {
        bgImg.srcset = `${bgSrc}&tr=w-480 480w, ${bgSrc}&tr=w-800 800w, ${bgSrc}&tr=w-1200 1200w`;
        bgImg.sizes = "(max-width: 640px) 240px, 300px";
      }
      bgImg.alt = "";
      bgImg.loading = "lazy";
      bgImg.decoding = "async";
      bgImg.width = 800;
      bgImg.height = 1000;
      bgWrap.appendChild(bgImg);

      const overlay = document.createElement("div");
      overlay.classList.add("project-poster__overlay");

      const content = document.createElement("div");
      content.classList.add("project-poster__body");

      if (project.role) {
        const roleP = document.createElement("p");
        roleP.classList.add("project-poster__role");
        roleP.textContent = project.role[selectedLanguage];
        content.appendChild(roleP);
      }

      const header = document.createElement("div");
      header.classList.add("project-poster__header");
      const title = document.createElement("h3");
      title.textContent = project.title;
      header.appendChild(title);
      content.appendChild(header);

      const desc = document.createElement("div");
      desc.classList.add("project-poster__desc");
      const descP = document.createElement("p");
      descP.textContent = project.descriptions[selectedLanguage];
      desc.appendChild(descP);
      content.appendChild(desc);

      if (project.outcome) {
        const outcomeP = document.createElement("p");
        outcomeP.classList.add("project-poster__outcome");
        outcomeP.textContent = project.outcome[selectedLanguage];
        content.appendChild(outcomeP);
      }

      const techWrap = document.createElement("div");
      techWrap.classList.add("project-poster__tech");

      Object.keys(project.technologies).forEach((tech) => {
        const tag = document.createElement("span");
        tag.textContent = tech;
        techWrap.appendChild(tag);
      });
      content.appendChild(techWrap);

      const linksWrap = document.createElement("div");
      linksWrap.classList.add("project-poster__links");

      if (project.projectUrl) {
        const liveLink = document.createElement("a");
        liveLink.classList.add("project-poster__live");
        liveLink.href = project.projectUrl;
        liveLink.target = "_blank";
        liveLink.rel = "noopener noreferrer";
        const liveIcon = document.createElement("i");
        liveIcon.className = "fa-solid fa-arrow-up-right-from-square";
        liveIcon.setAttribute("aria-hidden", "true");
        liveLink.appendChild(liveIcon);
        liveLink.append(` ${selectedLanguage === LANGUAGES.SPANISH ? "Ver proyecto" : "Live"}`);
        const liveNote = document.createElement("span");
        liveNote.classList.add("visually-hidden");
        liveNote.textContent = selectedLanguage === LANGUAGES.SPANISH ? " (se abre en una pestaña nueva)" : " (opens in a new tab)";
        liveLink.appendChild(liveNote);
        linksWrap.appendChild(liveLink);
      }

      if (project.repositoryUrl) {
        const codeLink = document.createElement("a");
        codeLink.classList.add("project-poster__code");
        codeLink.href = project.repositoryUrl;
        codeLink.target = "_blank";
        codeLink.rel = "noopener noreferrer";
        const codeIcon = document.createElement("i");
        codeIcon.className = "fa-solid fa-file-code";
        codeIcon.setAttribute("aria-hidden", "true");
        codeLink.appendChild(codeIcon);
        codeLink.append(" Code");
        const codeNote = document.createElement("span");
        codeNote.classList.add("visually-hidden");
        codeNote.textContent = selectedLanguage === LANGUAGES.SPANISH ? " (se abre en una pestaña nueva)" : " (opens in a new tab)";
        codeLink.appendChild(codeNote);
        linksWrap.appendChild(codeLink);
      }

      if (project.reportUrl || project.caseStudyUrl) {
        const reportLink = document.createElement("a");
        reportLink.classList.add("project-poster__code");
        reportLink.href = `${import.meta.env.BASE_URL || "/"}${project.reportUrl || project.caseStudyUrl}`;
        const reportIcon = document.createElement("i");
        reportIcon.className = "fa-solid fa-file-lines";
        reportIcon.setAttribute("aria-hidden", "true");
        reportLink.appendChild(reportIcon);
        reportLink.append(` ${selectedLanguage === LANGUAGES.SPANISH ? "Leer informe" : "Read report"}`);
        linksWrap.appendChild(reportLink);
      }

      content.appendChild(linksWrap);

      poster.appendChild(bgWrap);
      poster.appendChild(overlay);
      poster.appendChild(content);
      shelf.appendChild(poster);
    });
  };

  createProjectElements();

  languageEmitter.on("languageChanged", createProjectElements);

  return CONTENT_PROJECTS;
};

export { projectsContent };

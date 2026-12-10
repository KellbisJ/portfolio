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

  const posterCount = projectsMaterial.filter(
    (project) => project.visibility !== "private-report"
  ).length;

  const controls = document.createElement("div");
  controls.classList.add("project-shelf-controls");

  const prevButton = document.createElement("button");
  prevButton.type = "button";
  prevButton.classList.add("project-shelf-btn");
  prevButton.innerHTML = '<i class="fa-solid fa-chevron-left" aria-hidden="true"></i>';

  const nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.classList.add("project-shelf-btn");
  nextButton.innerHTML = '<i class="fa-solid fa-chevron-right" aria-hidden="true"></i>';

  const ticks = document.createElement("div");
  ticks.classList.add("project-shelf-ticks");
  ticks.setAttribute("aria-hidden", "true");

  const tickElements = Array.from({ length: posterCount }, () => {
    const tick = document.createElement("span");
    tick.classList.add("project-shelf-tick");
    ticks.appendChild(tick);
    return tick;
  });

  const counter = document.createElement("span");
  counter.classList.add("project-shelf-count");
  counter.setAttribute("aria-hidden", "true");

  controls.append(prevButton, nextButton, ticks, counter);
  CONTENT_PROJECTS.appendChild(controls);

  const scrollStep = () => {
    const poster = shelf.querySelector(".project-poster");
    if (!poster) return 0;
    const gap = Number.parseFloat(getComputedStyle(shelf).columnGap) || 0;
    return poster.getBoundingClientRect().width + gap;
  };

  const updateControls = () => {
    const step = scrollStep();
    const maxScroll = shelf.scrollWidth - shelf.clientWidth;
    const index =
      step > 0 ? Math.min(posterCount - 1, Math.round(shelf.scrollLeft / step)) : 0;
    tickElements.forEach((tick, tickIndex) => {
      tick.classList.toggle("is-active", tickIndex === index);
    });
    counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(posterCount).padStart(2, "0")}`;
    prevButton.disabled = shelf.scrollLeft <= 8;
    nextButton.disabled = shelf.scrollLeft >= maxScroll - 8;
  };

  const scrollShelf = (direction) => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    shelf.scrollBy({
      left: direction * scrollStep(),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  prevButton.addEventListener("click", () => scrollShelf(-1));
  nextButton.addEventListener("click", () => scrollShelf(1));
  shelf.addEventListener("scroll", updateControls, { passive: true });
  window.addEventListener("resize", updateControls);

  const createProjectElements = () => {
    shelf.innerHTML = "";
    const headingText =
      selectedLanguage === LANGUAGES.SPANISH ? "Trabajo seleccionado" : "Selected Work";
    sectionHeading.textContent = headingText;
    shelf.setAttribute("aria-label", headingText);
    prevButton.setAttribute(
      "aria-label",
      selectedLanguage === LANGUAGES.SPANISH ? "Proyecto anterior" : "Previous project"
    );
    nextButton.setAttribute(
      "aria-label",
      selectedLanguage === LANGUAGES.SPANISH ? "Proyecto siguiente" : "Next project"
    );
    requestAnimationFrame(updateControls);

    projectsMaterial
      .filter((project) => project.visibility !== "private-report")
      .forEach((project) => {
      const poster = document.createElement("article");
      poster.classList.add("project-poster");

      const media = document.createElement("div");
      media.classList.add("project-poster__media");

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
      bgImg.height = 500;
      media.appendChild(bgImg);

      const caption = document.createElement("div");
      caption.classList.add("project-poster__caption");

      const title = document.createElement("h3");
      title.classList.add("project-poster__title");
      title.textContent = project.title;
      caption.appendChild(title);

      if (project.outcome) {
        const outcomeP = document.createElement("p");
        outcomeP.classList.add("project-poster__outcome");
        outcomeP.textContent = project.outcome[selectedLanguage];
        caption.appendChild(outcomeP);
      }

      const foot = document.createElement("div");
      foot.classList.add("project-poster__foot");

      const techWrap = document.createElement("div");
      techWrap.classList.add("project-poster__tech");
      techWrap.textContent = Object.keys(project.technologies).join(" · ");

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

      foot.appendChild(techWrap);
      foot.appendChild(linksWrap);
      caption.appendChild(foot);

      poster.appendChild(media);
      poster.appendChild(caption);
      shelf.appendChild(poster);
    });
  };

  createProjectElements();

  languageEmitter.on("languageChanged", createProjectElements);

  return CONTENT_PROJECTS;
};

export { projectsContent };

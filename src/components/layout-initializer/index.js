import { createPreviewMe } from "../preview-me/index.js";
import { translateMenu } from "../translate-menu/index.js";
import { technologiesContent } from "../technologies/index.js";
import { projectsContent } from "../projects/index.js";
import { myStudiesContent } from "../my-studies/index.js";

const navLinkElements = {};

const body = document.body;

const LAYOUT = document.createElement("main");
LAYOUT.classList.add("layout", "layout-hidden");
LAYOUT.id = "main-content";

// Ruled nav bar
const stickyNav = document.createElement("nav");
stickyNav.classList.add("sticky-nav");

const navLinks = document.createElement("div");
navLinks.classList.add("sticky-nav__links");

// Page title
const siteName = document.createElement("span");
siteName.style.fontFamily = "var(--font-display)";
siteName.style.fontSize = "0.8rem";
siteName.style.fontWeight = "700";
siteName.style.letterSpacing = "0.12em";
siteName.style.textTransform = "uppercase";
siteName.style.color = "var(--color-text)";
siteName.textContent = "KS";
navLinks.appendChild(siteName);

const sections = [
  { id: "section-technologies", labelKey: "technologies", icon: "fa-microchip" },
  { id: "section-projects", labelKey: "projects", icon: "fa-code" },
  { id: "section-certifications", labelKey: "certifications", icon: "fa-book" },
];

sections.forEach((section) => {
  const link = document.createElement("a");
  link.href = `#${section.id}`;
  link.dataset.section = section.id;
  link.classList.add("nav-link");

  const icon = document.createElement("i");
  icon.className = `fa-solid ${section.icon}`;
  link.appendChild(icon);

  const text = document.createElement("span");
  text.textContent = section.labelKey;
  text.classList.add("nav-link__text");
  link.appendChild(text);

  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.getElementById(section.id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    Object.values(navLinkElements).forEach((el) => el.classList.remove("active"));
    link.classList.add("active");
  });

  navLinks.appendChild(link);
  navLinkElements[section.id] = link;
});

// Language toggle in nav
const translateBtn = document.createElement("button");
translateBtn.classList.add("sticky-nav__translate");
translateBtn.ariaLabel = "Change Language";

const translateIcon = document.createElement("i");
translateIcon.classList.add("fa-solid", "fa-language");

const langText = document.createElement("span");
langText.classList.add("lang-label");
langText.textContent = "ES";

translateBtn.append(translateIcon, langText);
navLinks.appendChild(translateBtn);

stickyNav.appendChild(navLinks);
LAYOUT.appendChild(stickyNav);

// Create all content sections
const techSection = document.createElement("section");
techSection.id = "section-technologies";
techSection.classList.add("content__technologies");

const techContent = technologiesContent();
techContent.style.width = "100%";

techSection.appendChild(techContent);

const projectsSection = document.createElement("section");
projectsSection.id = "section-projects";
projectsSection.classList.add("content__projects");

const projectsContentEl = projectsContent();
projectsContentEl.style.width = "100%";

projectsSection.appendChild(projectsContentEl);

const studiesSection = document.createElement("section");
studiesSection.id = "section-certifications";
studiesSection.classList.add("content__my__studies");

const studiesContentEl = myStudiesContent();
studiesContentEl.style.width = "100%";

studiesSection.appendChild(studiesContentEl);

LAYOUT.appendChild(techSection);
LAYOUT.appendChild(projectsSection);
LAYOUT.appendChild(studiesSection);

// Create preview me (hero header)
const CONTENT_ME = createPreviewMe();
if (CONTENT_ME) {
  LAYOUT.insertBefore(CONTENT_ME, techSection);
  CONTENT_ME.classList.add("hero-header");

  // Setup translate menu
  const updateTranslateMenu = translateMenu(translateBtn, langText);
  if (updateTranslateMenu) {
    updateTranslateMenu();
  }
}

body.appendChild(LAYOUT);

// Fade in layout after mount
requestAnimationFrame(() => {
  LAYOUT.classList.remove("layout-hidden");
});

// Section scroll spy
const observerOptions = {
  root: null,
  rootMargin: "-40% 0px -55% 0px",
  threshold: 0,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const sectionId = entry.target.id;
      Object.keys(navLinkElements).forEach((key) => {
        const el = navLinkElements[key];
        if (el) {
          el.classList.toggle("active", key === sectionId);
        }
      });
    }
  });
}, observerOptions);

Object.values(navLinkElements).forEach((link) => {
  const section = document.getElementById(link.dataset.section);
  if (section) observer.observe(section);
});

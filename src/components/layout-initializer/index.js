import { createPreviewMe } from "../preview-me/index.js";
import { translateMenu } from "../translate-menu/index.js";
import { technologiesContent } from "../technologies/index.js";
import { projectsContent } from "../projects/index.js";
import { researchContent } from "../research/index.js";
import { certificationsContent } from "../certifications/index.js";
import { aboutContent } from "../about/index.js";
import { contactContent } from "../contact/index.js";
import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";

const navLinkElements = {};

const body = document.body;

const LAYOUT = document.createElement("main");
LAYOUT.classList.add("layout", "layout-hidden");
LAYOUT.id = "main-content";
LAYOUT.tabIndex = -1;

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
  { id: "section-work", icon: "fa-code", labelEs: "Trabajo", labelEn: "Work" },
  { id: "section-research", icon: "fa-flask", labelEs: "Investigación", labelEn: "Research" },
  { id: "section-skills", icon: "fa-microchip", labelEs: "Habilidades", labelEn: "Skills" },
  { id: "section-certifications", icon: "fa-award", labelEs: "Certificaciones", labelEn: "Certifications" },
  { id: "section-about", icon: "fa-user", labelEs: "Sobre mí", labelEn: "About" },
  { id: "section-contact", icon: "fa-envelope", labelEs: "Contacto", labelEn: "Contact" },
];

sections.forEach((section) => {
  const link = document.createElement("a");
  link.href = `#${section.id}`;
  link.dataset.section = section.id;
  link.classList.add("nav-link");

  const icon = document.createElement("i");
  icon.className = `fa-solid ${section.icon}`;
  icon.setAttribute("aria-hidden", "true");
  link.appendChild(icon);

  const text = document.createElement("span");
  text.textContent = selectedLanguage === LANGUAGES.SPANISH ? section.labelEs : section.labelEn;
  text.classList.add("nav-link__text");
  text.dataset.labelEs = section.labelEs;
  text.dataset.labelEn = section.labelEn;
  link.appendChild(text);

  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.getElementById(section.id);
    if (target) {
      window.history.pushState(null, "", `#${section.id}`);
      target.scrollIntoView({ behavior: "smooth" });
      target.focus({ preventScroll: true });
    }
    Object.values(navLinkElements).forEach((el) => {
      el.classList.remove("active");
      el.removeAttribute("aria-current");
    });
    link.classList.add("active");
    link.setAttribute("aria-current", "true");
  });

  navLinks.appendChild(link);
  navLinkElements[section.id] = link;
});

// Language toggle in nav — wrapper owns the menu so no interactive
// element is ever nested inside the toggle button.
const translateWrap = document.createElement("div");
translateWrap.classList.add("sticky-nav__translate-wrap");

const translateBtn = document.createElement("button");
translateBtn.classList.add("sticky-nav__translate");
translateBtn.type = "button";

const translateIcon = document.createElement("i");
translateIcon.classList.add("fa-solid", "fa-language");
translateIcon.setAttribute("aria-hidden", "true");

const langText = document.createElement("span");
langText.classList.add("lang-label");
langText.textContent = "ES";

translateBtn.append(translateIcon, langText);
translateWrap.appendChild(translateBtn);
navLinks.appendChild(translateWrap);

stickyNav.appendChild(navLinks);
LAYOUT.appendChild(stickyNav);

const makeSection = (id, className, contentEl) => {
  const section = document.createElement("section");
  section.id = id;
  section.tabIndex = -1;
  section.classList.add(className);
  contentEl.style.width = "100%";
  section.appendChild(contentEl);
  return section;
};

const workSection = makeSection("section-work", "content__work", projectsContent());
const researchSection = makeSection("section-research", "content__research-section", researchContent());
const skillsSection = makeSection("section-skills", "content__skills-section", technologiesContent());
const certificationsSection = makeSection("section-certifications", "content__certifications-section", certificationsContent());
const aboutSection = makeSection("section-about", "content__about-section", aboutContent());
const contactSection = makeSection("section-contact", "content__contact-section", contactContent());

LAYOUT.append(workSection, researchSection, skillsSection, certificationsSection, aboutSection, contactSection);

// Footer
const footer = document.createElement("footer");
footer.classList.add("site-footer");
const footerText = document.createElement("p");
footer.appendChild(footerText);
LAYOUT.appendChild(footer);

const updateFooterAndNav = (lang) => {
  const isEs = (lang || selectedLanguage) === LANGUAGES.SPANISH;
  const year = new Date().getFullYear();
  footerText.textContent = isEs
    ? `© ${year} Kellbis Salazar · Hecho con HTML, CSS y JavaScript`
    : `© ${year} Kellbis Salazar · Built with HTML, CSS, and JavaScript`;
  document.querySelectorAll(".nav-link__text").forEach((el) => {
    el.textContent = isEs ? el.dataset.labelEs : el.dataset.labelEn;
  });
  const skipLink = document.querySelector(".skip-link");
  if (skipLink) skipLink.textContent = isEs ? "Saltar al contenido" : "Skip to content";
};
updateFooterAndNav();
languageEmitter.on("languageChanged", updateFooterAndNav);

// Create preview me (hero header)
const CONTENT_ME = createPreviewMe();
if (CONTENT_ME) {
  LAYOUT.insertBefore(CONTENT_ME, workSection);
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
          if (key === sectionId) {
            el.setAttribute("aria-current", "true");
          } else {
            el.removeAttribute("aria-current");
          }
        }
      });
    }
  });
}, observerOptions);

Object.values(navLinkElements).forEach((link) => {
  const section = document.getElementById(link.dataset.section);
  if (section) observer.observe(section);
});

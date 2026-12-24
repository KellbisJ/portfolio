import { createPreviewMe } from "../preview-me/index.js";
import { createLanguageSwitch } from "../language-switch/index.js";
import { technologiesContent } from "../technologies/index.js";
import { projectsContent } from "../projects/index.js";
import { researchContent } from "../research/index.js";
import { certificationsContent } from "../certifications/index.js";
import { aboutContent } from "../about/index.js";
import { contactContent } from "../contact/index.js";
import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";

const SECTIONS = [
  {
    id: "section-work",
    labelEs: "Trabajo",
    labelEn: "Work",
    titleEs: "Trabajo seleccionado",
    titleEn: "Selected Work",
    inSheet: true,
    content: projectsContent,
  },
  {
    id: "section-skills",
    labelEs: "Habilidades",
    labelEn: "Skills",
    titleEs: "Habilidades y tecnologías",
    titleEn: "Skills & Technologies",
    inSheet: true,
    content: technologiesContent,
  },
  {
    id: "section-certifications",
    labelEs: "Certificaciones",
    labelEn: "Certifications",
    titleEs: "Certificaciones",
    titleEn: "Certifications",
    inSheet: true,
    content: certificationsContent,
  },
  {
    id: "section-research",
    labelEs: "Artículos",
    labelEn: "Articles",
    titleEs: "Artículos",
    titleEn: "Articles",
    inSheet: true,
    content: researchContent,
  },
  {
    id: "section-about",
    labelEs: "Sobre mí",
    labelEn: "About",
    titleEs: "Sobre mí",
    titleEn: "About",
    inSheet: true,
    content: aboutContent,
  },
  {
    id: "section-contact",
    labelEs: "Contacto",
    labelEn: "Contact",
    titleEs: "Contacto",
    titleEn: "Contact",
    inSheet: false,
    content: contactContent,
  },
];

const skipLink = document.querySelector(".skip-link");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const nav = document.createElement("nav");
nav.classList.add("nav");

const brand = document.createElement("a");
brand.classList.add("nav__brand");
brand.href = "#top";
brand.textContent = "KS";

const navLinks = document.createElement("ul");
navLinks.classList.add("nav__links");

const navLinkElements = {};
const navLinkTexts = {};

const keepLinkVisible = (link) => {
  if (!link || navLinks.scrollWidth <= navLinks.clientWidth) return;
  const linkRect = link.getBoundingClientRect();
  const containerRect = navLinks.getBoundingClientRect();
  if (linkRect.left >= containerRect.left && linkRect.right <= containerRect.right) {
    return;
  }
  const target =
    navLinks.scrollLeft +
    (linkRect.left - containerRect.left) -
    (navLinks.clientWidth - linkRect.width) / 2;
  navLinks.scrollTo({
    left: target,
    behavior: reducedMotion ? "auto" : "smooth",
  });
};

const setActiveLink = (sectionId) => {
  Object.entries(navLinkElements).forEach(([id, link]) => {
    const active = id === sectionId;
    link.classList.toggle("active", active);
    if (active) {
      link.setAttribute("aria-current", "location");
      keepLinkVisible(link);
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

SECTIONS.forEach((section) => {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = `#${section.id}`;
  link.dataset.section = section.id;
  link.classList.add("nav-link");

  const label = document.createElement("span");
  label.classList.add("nav-link__text");
  link.appendChild(label);

  link.addEventListener("click", (event) => {
    event.preventDefault();
    const target = document.getElementById(section.id);
    if (target) {
      window.history.pushState(null, "", `#${section.id}`);
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      target.focus({ preventScroll: true });
    }
    setActiveLink(section.id);
  });

  item.appendChild(link);
  navLinks.appendChild(item);
  navLinkElements[section.id] = link;
  navLinkTexts[section.id] = label;
});

nav.append(brand, navLinks, createLanguageSwitch());
document.body.appendChild(nav);

const LAYOUT = document.createElement("main");
LAYOUT.classList.add("layout");
LAYOUT.id = "main-content";
LAYOUT.tabIndex = -1;

const hero = createPreviewMe();
hero.setAttribute("data-lang-motion", "");

const sheet = document.createElement("div");
sheet.classList.add("sheet");

const sheetSections = SECTIONS.filter((section) => section.inSheet).map(
  (config, index, all) => {
    const element = document.createElement("section");
    element.id = config.id;
    element.classList.add("sheet__section");
    element.setAttribute("data-lang-motion", "");
    element.tabIndex = -1;
    element.setAttribute("aria-labelledby", `${config.id}-title`);

    const head = document.createElement("header");
    head.classList.add("head");

    const heading = document.createElement("h2");
    heading.id = `${config.id}-title`;
    heading.classList.add("rise");

    const number = document.createElement("span");
    number.classList.add("head__no", "rise");
    number.textContent = `${String(index + 1).padStart(2, "0")} / ${String(
      all.length
    ).padStart(2, "0")}`;

    head.append(heading, number);
    element.append(head, config.content());
    sheet.appendChild(element);

    return { element, heading, config };
  }
);

const contactConfig = SECTIONS.find((section) => !section.inSheet);
const contactSection = document.createElement("section");
contactSection.id = contactConfig.id;
contactSection.classList.add("contact");
contactSection.setAttribute("data-lang-motion", "");
contactSection.tabIndex = -1;
contactSection.setAttribute("aria-labelledby", "section-contact-title");
contactSection.appendChild(contactConfig.content());

LAYOUT.append(hero, sheet, contactSection);
document.body.appendChild(LAYOUT);

const footer = document.createElement("footer");
footer.classList.add("site-footer");
footer.setAttribute("data-lang-motion", "");
const footerCopy = document.createElement("span");
const footerPlate = document.createElement("span");
footer.append(footerCopy, footerPlate);
document.body.appendChild(footer);

const updateChrome = (lang) => {
  const isEs = (lang || selectedLanguage) === LANGUAGES.SPANISH;
  const year = new Date().getFullYear();

  nav.setAttribute("aria-label", isEs ? "Principal" : "Main");
  brand.setAttribute(
    "aria-label",
    isEs ? "Kellbis Salazar — inicio" : "Kellbis Salazar — home"
  );

  SECTIONS.forEach((section) => {
    navLinkTexts[section.id].textContent = isEs ? section.labelEs : section.labelEn;
  });

  sheetSections.forEach(({ heading, config }) => {
    heading.textContent = isEs ? config.titleEs : config.titleEn;
  });

  if (skipLink) {
    skipLink.textContent = isEs ? "Saltar al contenido" : "Skip to content";
  }

  footerCopy.textContent = `© ${year} Kellbis Salazar`;
  footerPlate.textContent = isEs
    ? "Placa 00 — el campo bajo la página"
    : "Plate 00 — the field under the page";

  const activeLink = Object.values(navLinkElements).find((link) =>
    link.classList.contains("active")
  );
  if (activeLink) keepLinkVisible(activeLink);
};

const indexRises = () => {
  [hero, ...sheetSections.map((section) => section.element), contactSection].forEach(
    (root) => {
      root.querySelectorAll(".rise").forEach((element, index) => {
        element.style.setProperty("--rise-i", String(Math.min(index, 8)));
      });
    }
  );
};

updateChrome();
indexRises();

languageEmitter.on("languageChanged", (lang) => {
  updateChrome(lang);
  indexRises();
});

const revealTargets = [
  hero,
  ...sheetSections.map((section) => section.element),
  contactSection,
];

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        revealObserver.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.02 }
  );

  revealTargets.forEach((target) => revealObserver.observe(target));

  const scrollObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveLink(entry.target.id);
      });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
  );

  SECTIONS.forEach((section) => {
    const element = document.getElementById(section.id);
    if (element) scrollObserver.observe(element);
  });
} else {
  revealTargets.forEach((target) => target.classList.add("is-in"));
}

import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";

const techStack = [
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "Vue.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg" },
  { name: "Astro", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/astro/astro-original.svg" },
  { name: "Vite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg" },
  { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
  { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
  { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" },
  { name: "Django", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
  { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg" },
  { name: "Netlify", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/netlify/netlify-original.svg" },
];

const technologiesContent = () => {
  const CONTENT_TECHNOLOGIES = document.createElement("div");
  CONTENT_TECHNOLOGIES.classList.add("content__technologies");

  const heading = document.createElement("h2");
  heading.classList.add("cartouche");
  heading.textContent = selectedLanguage === LANGUAGES.SPANISH ? "Habilidades y Tecnologías" : "Skills & Technologies";
  CONTENT_TECHNOLOGIES.appendChild(heading);

  const grid = document.createElement("div");
  grid.classList.add("tech-grid");
  CONTENT_TECHNOLOGIES.appendChild(grid);

  const buildGrid = () => {
    grid.innerHTML = "";

    techStack.forEach((item) => {
      const badge = document.createElement("div");
      badge.className = "tech-badge";

      const iconEl = document.createElement("img");
      iconEl.src = item.icon;
      iconEl.alt = `${item.name}`;
      iconEl.width = 24;
      iconEl.height = 24;
      iconEl.loading = "lazy";
      iconEl.style.display = "block";
      iconEl.style.margin = "0 auto";

      const label = document.createElement("span");
      label.textContent = item.name;

      badge.appendChild(iconEl);
      badge.appendChild(label);
      grid.appendChild(badge);
    });
  };

  const updateHeading = () => {
    heading.textContent = selectedLanguage === LANGUAGES.SPANISH ? "Habilidades y Tecnologías" : "Skills & Technologies";
  };

  buildGrid();

  languageEmitter.on("languageChanged", updateHeading);

  return CONTENT_TECHNOLOGIES;
};

export { technologiesContent };

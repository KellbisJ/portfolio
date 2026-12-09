const icon = (name) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}-original.svg`;

const technologiesGroups = [
  {
    id: "web",
    titleEs: "Desarrollo web",
    titleEn: "Web development",
    items: [
      { name: "JavaScript", icon: icon("javascript/javascript") },
      { name: "TypeScript", icon: icon("typescript/typescript") },
      { name: "React", icon: icon("react/react") },
      { name: "Vue.js", icon: icon("vuejs/vuejs") },
      { name: "Astro", icon: icon("astro/astro") },
      { name: "Vite", icon: icon("vitejs/vitejs") },
      { name: "CSS3", icon: icon("css3/css3") },
      { name: "Tailwind CSS", icon: icon("tailwindcss/tailwindcss") },
    ],
  },
  {
    id: "backend",
    titleEs: "Backend y datos",
    titleEn: "Backend and data",
    items: [
      { name: "Python", icon: icon("python/python") },
      { name: "Node.js", icon: icon("nodejs/nodejs") },
      { name: "Express", icon: icon("express/express") },
      { name: "Django", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg" },
      { name: "PostgreSQL", icon: icon("postgresql/postgresql") },
    ],
  },
  {
    id: "ai-assisted",
    titleEs: "Desarrollo asistido por IA",
    titleEn: "AI-assisted development",
    items: [
      { name: "Pi agent", iconClass: "fa-solid fa-terminal" },
      { name: "Kilo Code", iconClass: "fa-solid fa-terminal" },
      { nameEn: "Cloud models", nameEs: "Modelos en la nube", iconClass: "fa-solid fa-cloud" },
      { nameEn: "Local models", nameEs: "Modelos locales", iconClass: "fa-solid fa-laptop-code" },
    ],
  },
  {
    id: "tools",
    titleEs: "Herramientas y flujos",
    titleEn: "Tools and workflows",
    items: [
      { name: "Docker", icon: icon("docker/docker") },
      { name: "Git", icon: icon("git/git") },
      { name: "GitHub", icon: icon("github/github") },
      { name: "Vercel", icon: icon("vercel/vercel") },
      { name: "Netlify", icon: icon("netlify/netlify") },
    ],
  },
];

export { technologiesGroups };

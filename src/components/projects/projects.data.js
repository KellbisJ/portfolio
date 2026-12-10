import { LANGUAGES } from "../../language/index.js";

const projectsMaterial = [
  {
    title: "MoviesKS",
    imageCard: "https://ik.imagekit.io/137/Portfolio/mobmoviesk.webp?updatedAt=1750621094027",
    imageBackground: "https://ik.imagekit.io/137/Portfolio/MoviesKSBACKGROUND.webp?updatedAt=1744037093527",
    projectUrl: "https://movies-ks-frontend.vercel.app/",
    repositoryUrl: "https://github.com/KellbisJ/MoviesKS",
    descriptions: {
      [LANGUAGES.SPANISH]: "Un sitio web para explorar películas y series.",
      [LANGUAGES.ENGLISH]: "A website for browsing movies and series.",
    },
    visibility: "public",
    role: {
      [LANGUAGES.SPANISH]: "Desarrollo frontend e integración de datos",
      [LANGUAGES.ENGLISH]: "Frontend development and data integration",
    },
    outcome: {
      [LANGUAGES.SPANISH]: "Sitio en vivo con repositorio público. Un catálogo de películas y series para explorar.",
      [LANGUAGES.ENGLISH]: "Live site with a public repo. A browsable catalogue of movies and series.",
    },
    technologies: {
      React: "",
      ViteJS: "",
      TypeScript: "",
      TailwindCSS: "",
      ExpressJS: "",
    },

    bgColor: "#DBEAFE",
  },
  {
    title: "MMapWWeb",
    imageCard: "https://ik.imagekit.io/137/Portfolio/mobMmapWweb.webp?updatedAt=1781011518028",
    imageBackground: "https://ik.imagekit.io/137/Portfolio/deskMmapWweb.webp?updatedAt=1781011518105",
    projectUrl: "https://kellbisj.github.io/mmapwweb/",
    repositoryUrl: "https://github.com/KellbisJ/MMapWWeb",
    descriptions: {
      [LANGUAGES.SPANISH]:
        "Una aplicación web para crear mapas mentales. Puedes crear, editar y visualizar diagramas interactivos, y exportar el mapa terminado en PNG o PDF para compartirlo o guardarlo.",
      [LANGUAGES.ENGLISH]:
        "A web app for drawing mind maps. You can create, edit, and view interactive diagrams, then export the finished map as PNG or PDF to share it or keep it.",
    },
    visibility: "public",
    role: {
      [LANGUAGES.SPANISH]: "Desarrollo de la aplicación",
      [LANGUAGES.ENGLISH]: "Application development",
    },
    outcome: {
      [LANGUAGES.SPANISH]: "Crear, editar y visualizar mapas mentales, con exportación a PNG/PDF.",
      [LANGUAGES.ENGLISH]: "Create, edit, and visualize mind maps. PNG/PDF export.",
    },
    technologies: {
      JavaScript: "",
      HTML: "",
      CSS: "",
      ViteJS: "",
    },
    bgColor: "#1E293B",
  },

  {
    title: "Rospercussion Website",
    imageCard: "https://ik.imagekit.io/137/Portfolio/cardwebrpercussion.webp?updatedAt=1766627503890",
    imageBackground: "https://ik.imagekit.io/137/Portfolio/webrpercussionbg.webp?updatedAt=1766627504063",
    projectUrl: "https://www.rospercussion.com/",
    repositoryUrl: "https://github.com/KellbisJ/rospercussionwebsite",
    descriptions: {
      [LANGUAGES.SPANISH]: "Un sitio web para un cliente, Rospercussion, artista percusionista con marca personal.",
      [LANGUAGES.ENGLISH]: "A website for a client, Rospercussion, a percussion artist with a personal brand.",
    },
    visibility: "public",
    role: {
      [LANGUAGES.SPANISH]: "Diseño y desarrollo para un cliente",
      [LANGUAGES.ENGLISH]: "Design and development for a client",
    },
    outcome: {
      [LANGUAGES.SPANISH]: "Sitio público de la marca personal del artista.",
      [LANGUAGES.ENGLISH]: "Public site for the artist's personal brand.",
    },
    technologies: {
      React: "",
      TypeScript: "",
      TailwindCSS: "",
      ViteJS: "",
    },

    bgColor: "#3B82F6",
  },

  {
    title: "English Journey Blog",
    imageCard: "https://ik.imagekit.io/137/Portfolio/mobMyEnglishJourney.jpeg?updatedAt=1751209918757",
    imageBackground: "https://ik.imagekit.io/137/Portfolio/engjourneyCARD.webp?updatedAt=1744037093009",
    projectUrl: "https://my-english-journey.vercel.app",
    repositoryUrl: "https://github.com/KellbisJ/my-english-journey",
    descriptions: {
      [LANGUAGES.SPANISH]: "Un blog donde anoto lo que aprendo en inglés.",
      [LANGUAGES.ENGLISH]: "A blog where I write down what I learn in English.",
    },
    visibility: "public",
    role: {
      [LANGUAGES.SPANISH]: "Diseño y desarrollo del blog",
      [LANGUAGES.ENGLISH]: "Blog design and development",
    },
    outcome: {
      [LANGUAGES.SPANISH]: "Blog público sobre mi aprendizaje de inglés.",
      [LANGUAGES.ENGLISH]: "A public blog about learning English.",
    },
    technologies: { React: "", TypeScript: "", TailwindCSS: "", ViteJS: "" },
    bgColor: "linear-gradient(to right, #4299e1, #9f7aea, #f56565)",
  },
  {
    title: "Consectetur adipiscing",
    visibility: "private-report",
    reportUrl: "articles/lorem-ipsum-3/",
    descriptions: {
      [LANGUAGES.SPANISH]: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
      [LANGUAGES.ENGLISH]: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
    },
    technologies: {},
  },
  {
    title: "Dolor sit amet",
    visibility: "private-report",
    reportUrl: "articles/lorem-ipsum-2/",
    descriptions: {
      [LANGUAGES.SPANISH]: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
      [LANGUAGES.ENGLISH]: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
    },
    technologies: {},
  },
  {
    title: "Lorem ipsum",
    visibility: "private-report",
    reportUrl: "articles/lorem-ipsum-1/",
    descriptions: {
      [LANGUAGES.SPANISH]: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
      [LANGUAGES.ENGLISH]: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
    },
    technologies: {},
  },
];

export { projectsMaterial };

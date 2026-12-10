import { LANGUAGES } from "../../language/index.js";

const projectsMaterial = [
  {
    title: "MoviesKS",
    imageCard: "https://ik.imagekit.io/137/Portfolio/mobmoviesk.webp?updatedAt=1750621094027",
    imageBackground: "https://ik.imagekit.io/137/Portfolio/MoviesKSBACKGROUND.webp?updatedAt=1744037093527",
    projectUrl: "https://movies-ks-frontend.vercel.app/",
    repositoryUrl: "https://github.com/KellbisJ/MoviesKS",
    descriptions: {
      [LANGUAGES.SPANISH]: "Este proyecto es un sitio web que permite a los usuarios consumir información sobre películas y series.",
      [LANGUAGES.ENGLISH]: "This project is a website that allows users to consume information about movies and series.",
    },
    visibility: "public",
    role: {
      [LANGUAGES.SPANISH]: "Desarrollo frontend e integración de datos",
      [LANGUAGES.ENGLISH]: "Frontend development and data integration",
    },
    outcome: {
      [LANGUAGES.SPANISH]: "Sitio publicado en vivo con repositorio público; catálogo consumible de películas y series.",
      [LANGUAGES.ENGLISH]: "Live published site with public repository; a consumable catalogue of movies and series.",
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
        "Este proyecto es una aplicación web de mapas mentales que permite a los usuarios crear, editar y visualizar diagramas interactivos. Una característica clave es la capacidad de exportar los mapas creados en formatos útiles como PNG o PDF para compartirlos o archivarlos.",
      [LANGUAGES.ENGLISH]:
        "This project is a mind map web application that allows users to create, edit, and visualize interactive diagrams. A key feature is the ability to export created maps into useful formats like PNG or PDF for sharing or archiving.",
    },
    visibility: "public",
    role: {
      [LANGUAGES.SPANISH]: "Desarrollo de la aplicación",
      [LANGUAGES.ENGLISH]: "Application development",
    },
    outcome: {
      [LANGUAGES.SPANISH]: "Creación, edición y visualización de mapas mentales con exportación a PNG/PDF.",
      [LANGUAGES.ENGLISH]: "Create, edit, and visualize mind maps with PNG/PDF export.",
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
      [LANGUAGES.SPANISH]: "Página hecha para un cliente que es un artista percusionista, marca personal [Rospercussion].",
      [LANGUAGES.ENGLISH]: "Page made for a client who is a percussion artist, personal brand [Rospercussion].",
    },
    visibility: "public",
    role: {
      [LANGUAGES.SPANISH]: "Diseño y desarrollo para un cliente",
      [LANGUAGES.ENGLISH]: "Design and development for a client",
    },
    outcome: {
      [LANGUAGES.SPANISH]: "Sitio público de marca personal para el artista [Rospercussion].",
      [LANGUAGES.ENGLISH]: "Public personal-brand website for the artist [Rospercussion].",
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
      [LANGUAGES.SPANISH]: "Un blog para plasmar y documentar las muchas cosas aprendidas en inglés.",
      [LANGUAGES.ENGLISH]: "A blog to capture and document the many things learned in English.",
    },
    visibility: "public",
    role: {
      [LANGUAGES.SPANISH]: "Diseño y desarrollo del blog",
      [LANGUAGES.ENGLISH]: "Blog design and development",
    },
    outcome: {
      [LANGUAGES.SPANISH]: "Blog público para documentar el aprendizaje de inglés.",
      [LANGUAGES.ENGLISH]: "Public blog documenting English learning.",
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

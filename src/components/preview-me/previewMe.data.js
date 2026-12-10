import { SITE } from "../../data/site.data.js";

const previewMeData = {
  meImgUrl: "https://avatars.githubusercontent.com/u/106561967?v=4&s=160",

  icons: {
    mailIcon: ["fa-solid", "fa-envelope"],
  },

  contentMeTranslations: {
    contentMe_ES: {
      greetingText_ES: `Kellbis Salazar`,
      contentMeText_ES: `Desarrollador de software que construye proyectos web basados en evidencia y escribe investigación técnica sobre IA local y sistemas algorítmicos. Disponible para nuevos proyectos.`,
      contactAction_ES: `Contacto`,
      viewWorkAction_ES: `Ver trabajo`,
      copyEmail_ES: `Copiar correo electrónico`,
      copiedTextElement_ES: `¡Copiado!`,
    },
    contentMe_EN: {
      greetingText_EN: `Kellbis Salazar`,
      contentMeText_EN: `Software developer building evidence-based web projects and writing technical research on local AI and algorithmic systems. Open to new work.`,
      contactAction_EN: `Contact`,
      viewWorkAction_EN: `View work`,
      copyEmail_EN: `Copy email address`,
      copiedTextElement_EN: `Copied!`,
    },
  },
};

const previewContentMeSocialMediaBox = [
  {
    url: SITE.githubUrl,
    icon: "fa-brands fa-github",
    labelEs: "GitHub (se abre en una pestaña nueva)",
    labelEn: "GitHub (opens in a new tab)",
  },
];

export { previewMeData, previewContentMeSocialMediaBox };

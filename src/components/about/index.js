import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";

const TEXT = {
  statement: {
    es: "Trabajo principalmente como desarrollador de software. Al mismo tiempo estudio fisioterapia y construyo herramientas para mis propios sistemas de estudio, en español y en inglés. Mi investigación técnica abarca sistemas algorítmicos, IA local e infraestructura de conocimiento.",
    en: "I work mainly as a software developer. At the same time I study physiotherapy, and I build tools for my own study systems in Spanish and English. My technical research covers algorithmic systems, local AI, and knowledge infrastructure.",
  },
  methodHeading: { es: "Cómo se organiza el trabajo", en: "How work is organized" },
  methodItems: {
    es: [
      "Los archivos de contexto fijan las reglas de operación.",
      "Los documentos de conocimiento describen cada dominio.",
      "Los documentos de vinculación conectan el conocimiento con los artefactos.",
      "La evidencia queda junto a las herramientas y máquinas utilizadas.",
      "Los artefactos locales se prueban antes de anotar conclusiones.",
    ],
    en: [
      "Context files set the operating rules.",
      "Knowledge documents describe each domain.",
      "Binding documents connect knowledge to artifacts.",
      "Evidence stays with the tools and machines behind it.",
      "Local artifacts get tested before anyone writes down a conclusion.",
    ],
  },
};

const aboutContent = () => {
  const container = document.createElement("div");
  container.classList.add("about");

  const statement = document.createElement("p");
  statement.classList.add("about__statement", "rise");

  const methodWrap = document.createElement("div");
  methodWrap.classList.add("rise");

  const methodHeading = document.createElement("h3");
  methodHeading.classList.add("about__subheading");

  const methodList = document.createElement("ol");
  methodList.classList.add("steps");

  methodWrap.append(methodHeading, methodList);
  container.append(statement, methodWrap);

  const render = (lang) => {
    const isEs = (lang || selectedLanguage) === LANGUAGES.SPANISH;
    const t = (key) => TEXT[key][isEs ? "es" : "en"];
    statement.textContent = t("statement");
    methodHeading.textContent = t("methodHeading");
    methodList.innerHTML = "";
    TEXT.methodItems[isEs ? "es" : "en"].forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      methodList.appendChild(li);
    });
  };

  render();
  languageEmitter.on("languageChanged", render);

  return container;
};

export { aboutContent };

import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";

const TEXT = {
  heading: { es: "Sobre mí", en: "About" },
  statement: {
    es: "El desarrollo de software es mi actividad profesional central. Estudio fisioterapia en paralelo y construyo herramientas para mis propios sistemas de estudio, en español y en inglés. Mi investigación técnica se centra en sistemas algorítmicos, IA local e infraestructura de conocimiento.",
    en: "Software development is my central professional activity. I study physiotherapy alongside it, and I build tools for my own study systems — in Spanish and English. My technical research focuses on algorithmic systems, local AI, and knowledge infrastructure.",
  },
  methodHeading: { es: "Cómo se organiza el trabajo", en: "How work is organized" },
  methodItems: {
    es: [
      "Los archivos de contexto definen las reglas de operación.",
      "Los documentos de conocimiento describen cada dominio.",
      "Los documentos de vinculación conectan el conocimiento con los artefactos.",
      "La evidencia queda registrada junto a las herramientas y máquinas utilizadas.",
      "Los artefactos locales se prueban antes de registrar conclusiones.",
    ],
    en: [
      "Context files define the operating rules.",
      "Knowledge documents describe each domain.",
      "Binding documents connect knowledge to artifacts.",
      "Evidence stays attached to the named tools and machines used.",
      "Local artifacts are tested before conclusions are recorded.",
    ],
  },
};

const aboutContent = () => {
  const container = document.createElement("div");
  container.classList.add("content__about");

  const heading = document.createElement("h2");
  heading.classList.add("cartouche");

  const layout = document.createElement("div");
  layout.classList.add("about__layout");

  const statement = document.createElement("p");
  statement.classList.add("about__statement");

  const methodWrap = document.createElement("div");

  const methodHeading = document.createElement("h3");
  methodHeading.classList.add("about__subheading");

  const methodList = document.createElement("ol");
  methodList.classList.add("about__method");

  methodWrap.append(methodHeading, methodList);
  layout.append(statement, methodWrap);
  container.append(heading, layout);

  const render = (lang) => {
    const isEs = (lang || selectedLanguage) === LANGUAGES.SPANISH;
    const t = (key) => TEXT[key][isEs ? "es" : "en"];
    heading.textContent = t("heading");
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

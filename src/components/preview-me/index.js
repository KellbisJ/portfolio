import { languageEmitter } from "../../language/eventEmitter.js";
import { selectedLanguage, LANGUAGES } from "../../language/index.js";
import { previewMeData } from "./previewMe.data.js";

const createPreviewMe = () => {
  const hero = document.createElement("section");
  hero.classList.add("hero");
  hero.id = "top";
  hero.setAttribute("aria-labelledby", "hero-title");

  const entry = document.createElement("div");
  entry.classList.add("hero__entry");

  const name = document.createElement("h1");
  name.classList.add("hero__headword");
  name.id = "hero-title";
  const nameFirst = document.createElement("span");
  nameFirst.classList.add("rise");
  nameFirst.textContent = "Kellbis";
  const nameBreak = document.createElement("br");
  const nameLast = document.createElement("span");
  nameLast.classList.add("rise");
  nameLast.textContent = "Salazar";
  name.append(nameFirst, nameBreak, nameLast);

  const gloss = document.createElement("p");
  gloss.classList.add("hero__gloss", "rise");

  const line = document.createElement("p");
  line.classList.add("hero__line", "rise");

  const status = document.createElement("p");
  status.classList.add("hero__status", "rise");

  const actions = document.createElement("div");
  actions.classList.add("hero__actions", "rise");

  const contactAction = document.createElement("a");
  contactAction.href = "#section-contact";
  contactAction.classList.add("btn", "btn--solid");

  const workAction = document.createElement("a");
  workAction.href = "#section-work";
  workAction.classList.add("btn");

  actions.append(contactAction, workAction);
  entry.append(name, gloss, line, status, actions);

  const frame = document.createElement("figure");
  frame.classList.add("hero__frame");

  const portrait = document.createElement("img");
  portrait.src = previewMeData.meImgUrl;
  portrait.width = 320;
  portrait.height = 320;
  portrait.loading = "eager";
  portrait.fetchPriority = "high";
  portrait.decoding = "async";

  const caption = document.createElement("figcaption");
  frame.append(portrait, caption);

  hero.append(entry, frame);

  const render = (lang) => {
    const isEs = (lang || selectedLanguage) === LANGUAGES.SPANISH;
    const t = previewMeData.contentMeTranslations[isEs ? "es" : "en"];
    gloss.textContent = t.gloss;
    line.textContent = t.description;
    status.textContent = t.status;
    contactAction.textContent = t.contactAction;
    workAction.textContent = t.viewWorkAction;
    portrait.alt = t.portraitAlt;
    caption.textContent = t.plateCaption;
  };

  render();
  languageEmitter.on("languageChanged", render);

  return hero;
};

export { createPreviewMe };

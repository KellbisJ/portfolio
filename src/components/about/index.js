import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";
import { aboutData } from "./about.data.js";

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
    const key = isEs ? "es" : "en";
    statement.textContent = aboutData.statement[key];
    methodHeading.textContent = aboutData.methodHeading[key];
    methodList.innerHTML = "";
    aboutData.methodItems[key].forEach((item) => {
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

import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";
import { technologiesGroups } from "./technologies.data.js";

const technologiesContent = () => {
  const container = document.createElement("div");
  container.classList.add("skills__grid");

  const render = (lang) => {
    const isEs = (lang || selectedLanguage) === LANGUAGES.SPANISH;
    container.innerHTML = "";

    technologiesGroups.forEach((group) => {
      const groupEl = document.createElement("div");
      groupEl.classList.add("skills__group", "rise");

      const title = document.createElement("h3");
      title.textContent = isEs ? group.titleEs : group.titleEn;
      groupEl.appendChild(title);

      const list = document.createElement("ul");

      group.items.forEach((item) => {
        const row = document.createElement("li");

        if (item.icon) {
          const image = document.createElement("img");
          image.src = item.icon;
          image.alt = "";
          image.width = 16;
          image.height = 16;
          image.loading = "lazy";
          image.decoding = "async";
          row.appendChild(image);
        }

        const label = document.createElement("span");
        label.textContent = item.name || (isEs ? item.nameEs : item.nameEn);
        row.appendChild(label);

        list.appendChild(row);
      });

      groupEl.appendChild(list);
      container.appendChild(groupEl);
    });
  };

  render();
  languageEmitter.on("languageChanged", render);

  return container;
};

export { technologiesContent };

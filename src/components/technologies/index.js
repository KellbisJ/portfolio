import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";
import { technologiesGroups } from "./technologies.data.js";

const TEXT = {
  heading: { es: "Habilidades y tecnologías", en: "Skills & Technologies" },
};

const technologiesContent = () => {
  const container = document.createElement("div");
  container.classList.add("content__skills");

  const heading = document.createElement("h2");
  heading.classList.add("cartouche");
  container.appendChild(heading);

  const body = document.createElement("div");
  body.classList.add("skills-groups");
  container.appendChild(body);

  const render = (lang) => {
    const isEs = (lang || selectedLanguage) === LANGUAGES.SPANISH;
    heading.textContent = isEs ? TEXT.heading.es : TEXT.heading.en;
    body.innerHTML = "";

    technologiesGroups.forEach((group) => {
      const groupEl = document.createElement("div");
      groupEl.classList.add("skills-group");

      const groupTitle = document.createElement("h3");
      groupTitle.classList.add("skills-group__title");
      groupTitle.textContent = isEs ? group.titleEs : group.titleEn;
      groupEl.appendChild(groupTitle);

      const hasIcons = group.items.some((item) => item.icon || item.iconClass);

      if (hasIcons) {
        const grid = document.createElement("div");
        grid.classList.add("skills-chip-grid");

        group.items.forEach((item) => {
          const chip = document.createElement("div");
          chip.classList.add("skills-chip");

          let iconEl;
          if (item.icon) {
            iconEl = document.createElement("img");
            iconEl.src = item.icon;
            iconEl.alt = "";
            iconEl.width = 28;
            iconEl.height = 28;
            iconEl.loading = "lazy";
            iconEl.decoding = "async";
            iconEl.classList.add("skills-chip__icon");
          } else {
            iconEl = document.createElement("i");
            iconEl.className = item.iconClass;
            iconEl.setAttribute("aria-hidden", "true");
            iconEl.classList.add("skills-chip__fonticon");
          }

          const nameEl = document.createElement("span");
          nameEl.textContent = item.name || (isEs ? item.nameEs : item.nameEn);

          chip.append(iconEl, nameEl);
          grid.appendChild(chip);
        });

        groupEl.appendChild(grid);
      } else {
        const list = document.createElement("ul");
        list.classList.add("skills-list");

        group.items.forEach((item) => {
          const row = document.createElement("li");
          row.classList.add("skills-item");
          row.textContent = isEs ? item.nameEs : item.nameEn;
          list.appendChild(row);
        });

        groupEl.appendChild(list);
      }

      body.appendChild(groupEl);
    });
  };

  render();
  languageEmitter.on("languageChanged", render);

  return container;
};

export { technologiesContent };

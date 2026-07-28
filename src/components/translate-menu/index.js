import { selectedLanguage, LANGUAGES, setSelectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";

const translateMenu = (translateBtn, langLabel) => {
  const menu = document.createElement("div");
  menu.classList.add("translate-menu");

  let isOpen = false;

  translateBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    isOpen = !isOpen;
    menu.classList.toggle("open", isOpen);
  });

  const updateLabel = () => {
    if (langLabel) {
      langLabel.textContent = selectedLanguage === LANGUAGES.SPANISH ? "ES" : "EN";
    }
  };

  const langConfig = [
    { key: LANGUAGES.SPANISH, label: "Español" },
    { key: LANGUAGES.ENGLISH, label: "English" },
  ];

  langConfig.forEach((lang) => {
      const btn = document.createElement("button");
      btn.textContent = lang.label;

      if (selectedLanguage === lang.key) {
        btn.classList.add("active");
        btn.setAttribute("aria-current", "true");
      }

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (selectedLanguage !== lang.key) {
          menu.classList.remove("open");
          isOpen = false;
          setSelectedLanguage(lang.key);
        }
      });

      menu.appendChild(btn);
    });

  translateBtn.appendChild(menu);

  document.addEventListener("click", (e) => {
    if (!translateBtn.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove("open");
      isOpen = false;
    }
  });

  languageEmitter.on("languageChanged", () => {
      updateLabel();
      const buttons = menu.querySelectorAll("button");
      langConfig.forEach((conf, index) => {
        if (selectedLanguage === conf.key) {
          buttons[index].classList.add("active");
          buttons[index].setAttribute("aria-current", "true");
        } else {
          buttons[index].classList.remove("active");
          buttons[index].removeAttribute("aria-current");
        }
      });
    });

  return updateLabel;
};

export { translateMenu };

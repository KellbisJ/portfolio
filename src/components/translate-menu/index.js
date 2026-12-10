import { selectedLanguage, LANGUAGES, setSelectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";

const translateMenu = (translateBtn, langLabel) => {
  const menu = document.createElement("div");
  menu.classList.add("translate-menu");
  menu.id = "translate-menu";
  menu.hidden = true;

  translateBtn.setAttribute("aria-haspopup", "true");
  translateBtn.setAttribute("aria-expanded", "false");
  translateBtn.setAttribute("aria-controls", menu.id);

  let isOpen = false;

  const closeMenu = (returnFocus = false) => {
    isOpen = false;
    menu.classList.remove("open");
    menu.hidden = true;
    translateBtn.setAttribute("aria-expanded", "false");
    if (returnFocus) translateBtn.focus({ preventScroll: true });
  };

  const openMenu = () => {
    isOpen = true;
    menu.classList.add("open");
    menu.hidden = false;
    translateBtn.setAttribute("aria-expanded", "true");
  };

  translateBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen) closeMenu(true);
  });

  const updateLabel = () => {
    const isEs = selectedLanguage === LANGUAGES.SPANISH;
    if (langLabel) {
      langLabel.textContent = isEs ? "ES" : "EN";
    }
    translateBtn.setAttribute(
      "aria-label",
      isEs ? "ES — Cambiar idioma" : "EN — Change language"
    );
  };

  const langConfig = [
    { key: LANGUAGES.SPANISH, label: "Español" },
    { key: LANGUAGES.ENGLISH, label: "English" },
  ];

  langConfig.forEach((lang) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = lang.label;

      if (selectedLanguage === lang.key) {
        btn.classList.add("active");
        btn.setAttribute("aria-current", "true");
      }

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeMenu(true);
        if (selectedLanguage !== lang.key) {
          setSelectedLanguage(lang.key);
        }
      });

      menu.appendChild(btn);
    });

  translateBtn.parentElement.appendChild(menu);

  document.addEventListener("click", (e) => {
    if (!translateBtn.contains(e.target) && !menu.contains(e.target)) {
      closeMenu();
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

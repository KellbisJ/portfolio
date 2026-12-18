import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";
import { certifications } from "../../data/certifications.data.js";

const TEXT = {
  verify: { es: "Verificar", en: "Verify" },
  opensNewTab: { es: "se abre en una pestaña nueva", en: "opens in a new tab" },
};

const exhibitNumber = (index) => String(index + 1).padStart(2, "0");

const certificationsContent = () => {
  const list = document.createElement("ol");
  list.classList.add("certs");

  const render = (lang) => {
    const isEs = (lang || selectedLanguage) === LANGUAGES.SPANISH;
    const t = (key) => TEXT[key][isEs ? "es" : "en"];

    list.innerHTML = "";

    certifications.forEach((certification, index) => {
      const title = isEs ? certification.titleEs : certification.titleEn;

      const item = document.createElement("li");
      item.classList.add("rise");

      const number = document.createElement("span");
      number.classList.add("no");
      number.textContent = exhibitNumber(index);

      const year = document.createElement("span");
      year.classList.add("year");
      year.textContent = certification.year;

      const name = document.createElement("span");
      name.classList.add("name");
      name.appendChild(document.createTextNode(certification.issuer));
      const small = document.createElement("small");
      small.textContent = title;
      name.appendChild(small);

      const verify = document.createElement("a");
      verify.href = certification.verificationUrl;
      verify.target = "_blank";
      verify.rel = "noopener noreferrer";
      verify.setAttribute(
        "aria-label",
        `${t("verify")} ${certification.issuer} — ${title}, ${certification.year} (${t("opensNewTab")})`
      );
      verify.appendChild(document.createTextNode(t("verify")));
      const arrow = document.createElement("span");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = " ↗";
      verify.appendChild(arrow);

      item.append(number, year, name, verify);
      list.appendChild(item);
    });
  };

  render();
  languageEmitter.on("languageChanged", render);

  return list;
};

export { certificationsContent };

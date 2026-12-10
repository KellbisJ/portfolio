import { LANGUAGES, selectedLanguage } from "../../language/index.js";
import { languageEmitter } from "../../language/eventEmitter.js";
import { certifications } from "../../data/certifications.data.js";
import { resolveCover } from "../card/index.js";

const TEXT = {
  heading: { es: "Certificaciones", en: "Certifications" },
  verifyAt: { es: "Verificar en", en: "Verify at" },
};

const exhibitNumber = (index) => String(index + 1).padStart(2, "0");

const certificationsContent = () => {
  const container = document.createElement("div");
  container.classList.add("content__certifications");

  const heading = document.createElement("h2");
  heading.classList.add("cartouche");
  container.appendChild(heading);

  const stageWrap = document.createElement("div");
  stageWrap.classList.add("cert-stage");
  container.appendChild(stageWrap);

  let selectedIndex = 0;

  const applySelection = () => {
    stageWrap.querySelectorAll(".cert-stage__slide").forEach((slide, index) => {
      slide.classList.toggle("is-active", index === selectedIndex);
    });
    stageWrap.querySelectorAll(".cert-stage__label").forEach((label, index) => {
      label.classList.toggle("is-active", index === selectedIndex);
    });
  };

  stageWrap.addEventListener("change", (event) => {
    if (!event.target.classList.contains("cert-stage__radio")) return;
    selectedIndex = Number(event.target.dataset.index);
    applySelection();
  });

  stageWrap.addEventListener("focusin", (event) => {
    if (!event.target.classList.contains("cert-stage__radio")) return;
    stageWrap
      .querySelector(`label[for="${event.target.id}"]`)
      ?.classList.add("is-focused");
  });

  stageWrap.addEventListener("focusout", (event) => {
    if (!event.target.classList.contains("cert-stage__radio")) return;
    stageWrap
      .querySelector(`label[for="${event.target.id}"]`)
      ?.classList.remove("is-focused");
  });

  const render = (lang) => {
    const isEs = (lang || selectedLanguage) === LANGUAGES.SPANISH;
    const t = (key) => TEXT[key][isEs ? "es" : "en"];
    heading.textContent = t("heading");
    stageWrap.innerHTML = "";
    if (selectedIndex >= certifications.length) selectedIndex = 0;

    const viewer = document.createElement("div");
    viewer.classList.add("cert-stage__viewer");

    const stage = document.createElement("div");
    stage.classList.add("cert-stage__stage");
    viewer.appendChild(stage);

    const list = document.createElement("div");
    list.classList.add("cert-stage__list");
    list.setAttribute("role", "group");
    list.setAttribute("aria-label", t("heading"));
    list.tabIndex = 0;
    viewer.appendChild(list);

    certifications.forEach((certification, index) => {
      const title = isEs ? certification.titleEs : certification.titleEn;
      const number = exhibitNumber(index);
      const radioId = `cert-stage-${index + 1}`;

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "cert-stage";
      radio.id = radioId;
      radio.classList.add("cert-stage__radio");
      radio.dataset.index = index;
      radio.checked = index === selectedIndex;
      stageWrap.appendChild(radio);

      const slide = document.createElement("figure");
      slide.classList.add("cert-stage__slide");

      const cover = resolveCover(certification.cover, isEs);
      if (cover?.src) {
        const doc = document.createElement("img");
        doc.classList.add("cert-stage__doc");
        doc.src = cover.src;
        if (cover.src.includes("ik.imagekit.io")) {
          doc.srcset = `${cover.src}&tr=w-700 700w, ${cover.src}&tr=w-1200 1200w`;
          doc.sizes = "(max-width: 760px) 90vw, 620px";
        }
        doc.alt = cover.alt || "";
        doc.loading = "lazy";
        doc.decoding = "async";
        doc.width = 700;
        doc.height = 437;
        slide.appendChild(doc);
      } else {
        const plate = document.createElement("div");
        plate.classList.add("cert-stage__plate");
        plate.setAttribute("aria-hidden", "true");
        const plateText = document.createElement("span");
        plateText.classList.add("cert-stage__plate-text");
        plateText.textContent = number;
        plate.appendChild(plateText);
        slide.appendChild(plate);
      }

      const caption = document.createElement("figcaption");
      caption.classList.add("cert-stage__caption");

      const captionText = document.createElement("div");
      const meta = document.createElement("p");
      meta.classList.add("card__meta");
      meta.textContent = `${number} · ${certification.year} · ${certification.issuer}`;
      captionText.appendChild(meta);

      const slideTitle = document.createElement("h3");
      slideTitle.classList.add("cert-stage__caption-title");
      slideTitle.textContent = title;
      captionText.appendChild(slideTitle);
      caption.appendChild(captionText);

      const verifyLink = document.createElement("a");
      verifyLink.classList.add("card__link");
      verifyLink.href = certification.verificationUrl;
      verifyLink.target = "_blank";
      verifyLink.rel = "noopener noreferrer";
      verifyLink.appendChild(
        document.createTextNode(`${t("verifyAt")} ${certification.issuer}`)
      );
      const suffix = document.createElement("span");
      suffix.classList.add("visually-hidden");
      suffix.textContent = ` — ${title}, ${certification.year} (${isEs ? "se abre en una pestaña nueva" : "opens in a new tab"})`;
      verifyLink.appendChild(suffix);
      verifyLink.appendChild(document.createTextNode(" →"));
      caption.appendChild(verifyLink);

      slide.appendChild(caption);
      stage.appendChild(slide);

      const label = document.createElement("label");
      label.classList.add("cert-stage__label");
      label.htmlFor = radioId;

      const labelMeta = document.createElement("span");
      labelMeta.classList.add("card__meta", "cert-stage__label-meta");
      labelMeta.textContent = `${number} · ${certification.year} · ${certification.issuer}`;
      label.appendChild(labelMeta);

      const labelTitle = document.createElement("span");
      labelTitle.classList.add("cert-stage__label-title");
      labelTitle.textContent = title;
      label.appendChild(labelTitle);

      list.appendChild(label);
    });

    stageWrap.appendChild(viewer);
    applySelection();
  };

  render();
  languageEmitter.on("languageChanged", render);

  return container;
};

export { certificationsContent };

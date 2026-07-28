import { languageEmitter } from "../../language/eventEmitter.js";
import { selectedLanguage, LANGUAGES } from "../../language/index.js";
import { copyFieldText } from "../../utils/copy-field/index.js";
import { imgCreatorDisplayer } from "../../utils/img-creator-displayer/index.js";
import { previewMeData, previewContentMeSocialMediaBox } from "./previewMe.data.js";

const contentImg = document.createElement("div");
contentImg.classList.add("content__img");

const createPreviewMe = () => {
  const previewMeImgUrl = previewMeData.meImgUrl;
  const previewMeIcons = previewMeData.icons;
  const previewMeContentMeTranlations = previewMeData.contentMeTranslations;

  const hero = document.createElement("section");
  hero.classList.add("hero");

  const imgLoadingSkeletonPulse = document.createElement("div");
  imgLoadingSkeletonPulse.classList.add("meImgSk");

  imgCreatorDisplayer("meImg", previewMeImgUrl, contentImg, imgLoadingSkeletonPulse);

  const myName = document.createElement("h1");
  myName.classList.add("my__name");
  myName.textContent = "Kellbis Salazar";

  const contentMeDescription = document.createElement("p");
  contentMeDescription.classList.add("hero__desc");

  const socialWrap = document.createElement("div");
  socialWrap.classList.add("hero__social");

  previewContentMeSocialMediaBox.forEach((socialMediaLink) => {
      const aElement = document.createElement("a");
      aElement.href = socialMediaLink.url;
      aElement.target = "_blank";
      aElement.rel = "noopener noreferrer";
      aElement.classList.add("social-media-element");

      const icon = document.createElement("i");
      icon.classList.add(socialMediaLink.icon);

      aElement.appendChild(icon);
      socialWrap.appendChild(aElement);
    });

  const emailCopyElement = document.createElement("button");
  emailCopyElement.classList.add("social-media-element", "email__copy");

  const copiedMailText = document.createElement("p");
  copiedMailText.classList.add("copy-mail-text", "hidden");
  copiedMailText.id = "copyMailPreview";
  copiedMailText.ariaLive = "polite";

  const mailICon = document.createElement("i");
  mailICon.classList.add(...previewMeIcons.mailIcon);
  mailICon.id = "mailIcon";

  const inputMailField = document.createElement("input");
  inputMailField.type = "text";
  inputMailField.value = "kellbisdevsw@gmail.com";
  inputMailField.style = "position: absolute; left: -9999px";

  emailCopyElement.appendChild(copiedMailText);
  emailCopyElement.appendChild(mailICon);
  emailCopyElement.appendChild(inputMailField);
  socialWrap.appendChild(emailCopyElement);

  emailCopyElement.addEventListener("click", () => {
    copyFieldText(inputMailField, emailCopyElement, copiedMailText);
  });

  // --- Layout: photo + name on left, description + social on right ---
  const heroLeft = document.createElement("div");
  heroLeft.classList.add("hero__left");
  heroLeft.appendChild(contentImg);
  heroLeft.appendChild(myName);

  // --- Layout: photo + name on left, description + social on right ---
  const heroRight = document.createElement("div");
  heroRight.classList.add("hero__right");
  heroRight.appendChild(contentMeDescription);
  heroRight.appendChild(socialWrap);

  hero.appendChild(heroLeft);
  hero.appendChild(heroRight);

  const updateCopiedText = (lang) => {
    const el = document.querySelector(".copy-mail-text");
    if (!el) return;
    if (lang === LANGUAGES.SPANISH) {
      el.textContent = previewMeContentMeTranlations.contentMe_ES.copiedTextElement_ES;
    } else if (lang === LANGUAGES.ENGLISH) {
      el.textContent = previewMeContentMeTranlations.contentMe_EN.copiedTextElement_EN;
    }
  };

  const updateDescription = (lang) => {
    if (lang === LANGUAGES.SPANISH) {
      contentMeDescription.textContent = previewMeContentMeTranlations.contentMe_ES.contentMeText_ES;
    } else if (lang === LANGUAGES.ENGLISH) {
      contentMeDescription.textContent = previewMeContentMeTranlations.contentMe_EN.contentMeText_EN;
    }
  };

  updateCopiedText(selectedLanguage);
  updateDescription(selectedLanguage);

  languageEmitter.on("languageChanged", (lang) => {
    updateDescription(lang);
    updateCopiedText(lang);
  });

  CONTENT_ME.appendChild(hero);

  return CONTENT_ME;
};

const CONTENT_ME = document.createElement("div");
CONTENT_ME.classList.add("content__me");

export { createPreviewMe };

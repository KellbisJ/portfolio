import { languageEmitter } from "../../language/eventEmitter.js";
import { selectedLanguage, LANGUAGES } from "../../language/index.js";
import { copyFieldText } from "../../utils/copy-field/index.js";
import { imgCreatorDisplayer } from "../../utils/img-creator-displayer/index.js";
import { previewMeData, previewContentMeSocialMediaBox } from "./previewMe.data.js";
import { SITE } from "../../data/site.data.js";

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

  const avatarImg = imgCreatorDisplayer("meImg", previewMeImgUrl, contentImg, imgLoadingSkeletonPulse);
  avatarImg.alt = "Portrait of Kellbis Salazar";
  avatarImg.loading = "eager";
  avatarImg.fetchPriority = "high";

  const myName = document.createElement("h1");
  myName.classList.add("my__name");
  myName.textContent = "Kellbis Salazar";

  const contentMeDescription = document.createElement("p");
  contentMeDescription.classList.add("hero__desc");

  const socialWrap = document.createElement("div");
  socialWrap.classList.add("hero__social");

  const socialLinkEls = [];

  previewContentMeSocialMediaBox.forEach((socialMediaLink) => {
      const aElement = document.createElement("a");
      aElement.href = socialMediaLink.url;
      aElement.target = "_blank";
      aElement.rel = "noopener noreferrer";
      aElement.classList.add("social-media-element");

      aElement.setAttribute(
        "aria-label",
        selectedLanguage === LANGUAGES.SPANISH ? socialMediaLink.labelEs : socialMediaLink.labelEn
      );

      const icon = document.createElement("i");
      icon.classList.add(...socialMediaLink.icon.split(" "));
      icon.setAttribute("aria-hidden", "true");

      aElement.appendChild(icon);
      socialLinkEls.push({ el: aElement, link: socialMediaLink });
      socialWrap.appendChild(aElement);
    });

  const emailCopyElement = document.createElement("button");
  emailCopyElement.classList.add("social-media-element", "email__copy");

  const copiedMailText = document.createElement("span");
  copiedMailText.classList.add("copy-mail-text", "hidden");
  copiedMailText.id = "copyMailPreview";
  copiedMailText.ariaLive = "polite";

  const mailICon = document.createElement("i");
  mailICon.classList.add(...previewMeIcons.mailIcon);
  mailICon.id = "mailIcon";
  mailICon.setAttribute("aria-hidden", "true");

  const inputMailField = document.createElement("input");
  inputMailField.type = "text";
  inputMailField.value = SITE.email;
  inputMailField.tabIndex = -1;
  inputMailField.style = "position: absolute; left: -9999px";

  emailCopyElement.appendChild(copiedMailText);
  emailCopyElement.appendChild(mailICon);
  socialWrap.appendChild(emailCopyElement);
  socialWrap.appendChild(inputMailField);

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

  const actionsWrap = document.createElement("div");
  actionsWrap.classList.add("hero__actions");

  const contactAction = document.createElement("a");
  contactAction.href = "#section-contact";
  contactAction.classList.add("hero-action", "hero-action--primary");

  const workAction = document.createElement("a");
  workAction.href = "#section-work";
  workAction.classList.add("hero-action", "hero-action--secondary");

  actionsWrap.append(contactAction, workAction);
  hero.appendChild(actionsWrap);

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
      contactAction.textContent = previewMeContentMeTranlations.contentMe_ES.contactAction_ES;
      workAction.textContent = previewMeContentMeTranlations.contentMe_ES.viewWorkAction_ES;
      emailCopyElement.setAttribute("aria-label", previewMeContentMeTranlations.contentMe_ES.copyEmail_ES);
      socialLinkEls.forEach(({ el, link }) => el.setAttribute("aria-label", link.labelEs));
    } else if (lang === LANGUAGES.ENGLISH) {
      contentMeDescription.textContent = previewMeContentMeTranlations.contentMe_EN.contentMeText_EN;
      contactAction.textContent = previewMeContentMeTranlations.contentMe_EN.contactAction_EN;
      workAction.textContent = previewMeContentMeTranlations.contentMe_EN.viewWorkAction_EN;
      emailCopyElement.setAttribute("aria-label", previewMeContentMeTranlations.contentMe_EN.copyEmail_EN);
      socialLinkEls.forEach(({ el, link }) => el.setAttribute("aria-label", link.labelEn));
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

// One placard anatomy for articles and certifications.
// Callers resolve text and cover alt text for the active language;
// this builder only assembles the shared regions in source order:
// media, header, content, footer.
const resolveCover = (cover, isEs) => {
  if (!cover?.src) return null;
  return {
    src: cover.src,
    alt: (isEs ? cover.altEs : cover.altEn) || "",
    width: cover.width,
    height: cover.height,
  };
};

const createCard = ({
  className = "",
  cover = null,
  plateText = "",
  meta = "",
  title = "",
  titleHref = null,
  headingLevel = 4,
  summary = null,
  tags = null,
  related = null,
  footerLink = null,
}) => {
  const card = document.createElement("article");
  card.classList.add("card", ...className.split(" ").filter(Boolean));

  if (cover?.src) {
    const media = document.createElement("div");
    media.classList.add("card__media");
    const image = document.createElement("img");
    image.src = cover.src;
    image.alt = cover.alt || "";
    if (cover.width) image.width = cover.width;
    if (cover.height) image.height = cover.height;
    image.loading = "lazy";
    image.decoding = "async";
    media.appendChild(image);
    card.appendChild(media);
  } else {
    const plate = document.createElement("div");
    plate.classList.add("card__media", "card__plate");
    plate.setAttribute("aria-hidden", "true");
    const plateLabel = document.createElement("span");
    plateLabel.classList.add("card__plate-text");
    plateLabel.textContent = plateText;
    plate.appendChild(plateLabel);
    card.appendChild(plate);
  }

  const header = document.createElement("header");
  header.classList.add("card__header");

  if (meta) {
    const metaEl = document.createElement("p");
    metaEl.classList.add("card__meta");
    metaEl.textContent = meta;
    header.appendChild(metaEl);
  }

  const heading = document.createElement(`h${headingLevel}`);
  heading.classList.add("card__title");
  if (titleHref) {
    const link = document.createElement("a");
    link.classList.add("card-link");
    link.href = titleHref;
    link.textContent = title;
    heading.appendChild(link);
  } else {
    heading.textContent = title;
  }
  header.appendChild(heading);
  card.appendChild(header);

  if (summary || tags?.length || related) {
    const content = document.createElement("div");
    content.classList.add("card__content");

    if (summary) {
      const summaryEl = document.createElement("p");
      summaryEl.textContent = summary;
      content.appendChild(summaryEl);
    }

    if (tags?.length) {
      const tagList = document.createElement("ul");
      tagList.classList.add("card__tags");
      tags.forEach((tag) => {
        const item = document.createElement("li");
        item.textContent = tag;
        tagList.appendChild(item);
      });
      content.appendChild(tagList);
    }

    if (related) {
      const relatedEl = document.createElement("p");
      relatedEl.classList.add("card__related");
      relatedEl.textContent = related;
      content.appendChild(relatedEl);
    }

    card.appendChild(content);
  }

  if (footerLink) {
    const footer = document.createElement("footer");
    footer.classList.add("card__footer");

    const link = document.createElement("a");
    link.classList.add("card__link");
    link.href = footerLink.href;
    if (footerLink.external) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    link.appendChild(document.createTextNode(footerLink.label));
    if (footerLink.suffix) {
      const suffix = document.createElement("span");
      suffix.classList.add("visually-hidden");
      suffix.textContent = footerLink.suffix;
      link.appendChild(suffix);
    }
    link.appendChild(document.createTextNode(" →"));
    footer.appendChild(link);
    card.appendChild(footer);
  }

  return card;
};

export { createCard, resolveCover };

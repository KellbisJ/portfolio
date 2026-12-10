// cover: { src, altEs, altEn } or null. Null renders the typographic plate.
// Images are ~1200px WebP, 16:10 crop-safe, centre-weighted.
// category is the kind of piece; relatedProject carries provenance (its public/private status lives on the project record).
const articles = [
  {
    slug: "lorem-ipsum-1",
    url: "articles/lorem-ipsum-1/",
    cover: null,
    titleEn: "Lorem ipsum dolor sit amet",
    titleEs: "Lorem ipsum dolor sit amet",
    summaryEn:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    summaryEs:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    date: "2026-12-08",
    category: "research",
    tagsEn: ["lorem", "ipsum", "dolor"],
    tagsEs: ["lorem", "ipsum", "dolor"],
    relatedProject: "Lorem ipsum",
  },
  {
    slug: "lorem-ipsum-2",
    url: "articles/lorem-ipsum-2/",
    cover: null,
    titleEn: "Lorem ipsum dolor sit amet",
    titleEs: "Lorem ipsum dolor sit amet",
    summaryEn:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    summaryEs:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    date: "2026-12-05",
    category: "research",
    tagsEn: ["lorem", "ipsum", "dolor"],
    tagsEs: ["lorem", "ipsum", "dolor"],
    relatedProject: "Lorem ipsum",
  },
  {
    slug: "lorem-ipsum-3",
    url: "articles/lorem-ipsum-3/",
    cover: null,
    titleEn: "Lorem ipsum dolor sit amet",
    titleEs: "Lorem ipsum dolor sit amet",
    summaryEn:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    summaryEs:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    date: "2026-11-24",
    category: "research",
    tagsEn: ["lorem", "ipsum", "dolor"],
    tagsEs: ["lorem", "ipsum", "dolor"],
    relatedProject: "Lorem ipsum",
  },
];

const sortedArticles = [...articles].sort((a, b) => b.date.localeCompare(a.date));

// Filter order on the articles index; only categories present in the records are shown.
const articleCategories = ["research", "books", "notes"];

export { articles, sortedArticles, articleCategories };

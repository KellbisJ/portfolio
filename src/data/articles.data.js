const articles = [
  {
    slug: "what-survives-the-way-of-learning",
    url: "articles/what-survives-the-way-of-learning/",
    cover: {
      src: "https://ik.imagekit.io/137/Portfolio/1449c7c8fe31ccadb8911b7ac7f68408.jpg?updatedAt=1796995142353",
    },
    titleEn: "What Survives: The Way of Learning",
    titleEs: "Lo que sobrevive: la manera de aprender",
    summaryEn:
      "What survives when the knowledge you took years to acquire stops being worth anything: what transfers between fields is the way of learning.",
    summaryEs:
      "Qué sobrevive cuando el conocimiento que tardaste años en adquirir deja de valer algo: lo que transfiere entre campos es la manera de aprender.",
    date: "2026-12-10",
    category: "research",
    tagsEn: ["Learning", "Study methods", "Programming", "Physiotherapy"],
    tagsEs: ["Aprendizaje", "Métodos de estudio", "Programación", "Fisioterapia"],
    relatedProject: "Mastery Roadmap",
  },
];

const sortedArticles = [...articles].sort((a, b) => b.date.localeCompare(a.date));

// Filter order on the articles index; only categories present in the records are shown.
const articleCategories = ["research", "books", "notes"];

export { articles, sortedArticles, articleCategories };

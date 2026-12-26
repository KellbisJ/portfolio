const articles = [
  {
    slug: "walking-through-market-cycles",
    url: "articles/walking-through-market-cycles/",
    cover: {
      src: "https://ik.imagekit.io/137/Portfolio/Articles/2026_tradesreview/_%20(2).jpeg",
      altEs: "Un hombre con rostro de gráfico de velas dentro de un triángulo negro, un ojo en la frente.",
      altEn: "A man with a candlestick-chart face inside a black triangle, one eye on the forehead.",
    },
    titleEn: "Walking Through Market Cycles: A Review of Bitcoin's Price Action This Year",
    titleEs: "Caminando por los ciclos del mercado: una revisión de la acción del precio de Bitcoin este año",
    summaryEn:
      "Five swing trades on the weekly chart, three wins and two losses, and the decision that closed a trading year.",
    summaryEs:
      "Cinco swing trades en el gráfico semanal, tres victorias y dos derrotas, y la decisión que cerró un año de operaciones.",
    date: "2026-12-26",
    category: "notes",
    tagsEn: ["Trading", "Bitcoin", "Weekly chart", "Drawdown"],
    tagsEs: ["Trading", "Bitcoin", "Gráfico semanal", "Drawdown"],
    relatedProject: "Personal trading journal, 2026",
  },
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
  {
    slug: "repaso-sistema-oseo-articular",
    url: "articles/repaso-sistema-oseo-articular/",
    cover: {
      src: "https://ik.imagekit.io/137/Portfolio/articlesimg/_.jpeg",
      altEs: "Repaso de Sistema Óseo y Articular",
      altEn: "Osseous and Articular System Review",
    },
    titleEn: "Osseous and Articular System Review",
    titleEs: "Repaso de Sistema Óseo y Articular",
    summaryEn:
      "A review of the 27 topics of the Osseous and Articular System course: the bones, joints and tissues that form the locomotor system.",
    summaryEs:
      "Repaso de los 27 temas de la materia Sistema Óseo y Articular: los huesos, las articulaciones y los tejidos que forman el aparato locomotor.",
    date: "2026-12-19",
    category: "notes",
    tagsEn: ["Anatomy", "Osseous system", "Joints", "Physiotherapy"],
    tagsEs: ["Anatomía", "Sistema óseo", "Articulaciones", "Fisioterapia"],
    relatedProject: "Apuntes de Fisioterapia, UNEFM",
  },
];

const sortedArticles = [...articles].sort((a, b) => b.date.localeCompare(a.date));

// Filter order on the articles index; only categories present in the records are shown.
const articleCategories = ["research", "books", "notes"];

export { articles, sortedArticles, articleCategories };

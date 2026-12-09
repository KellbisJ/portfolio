// cover: { src, altEs, altEn } or null. Null renders the typographic plate.
// Images are ~1200px WebP, 16:10 crop-safe, centre-weighted.
const articles = [
  {
    slug: "arena-model-evaluation",
    url: "articles/arena-model-evaluation/",
    cover: null,
    titleEn: "Evaluating Local Models: Task Design and Judging Protocols",
    titleEs: "Evaluar modelos locales: diseño de tareas y protocolos de juicio",
    summaryEn:
      "How a private evaluation arena treats task design, acceptance criteria, and preserved failures as evidence rather than noise.",
    summaryEs:
      "Cómo una arena privada de evaluación trata el diseño de tareas, los criterios de aceptación y los fallos preservados como evidencia, no como ruido.",
    date: "2026-12-08",
    tags: ["local-ai", "evaluation", "benchmarks"],
    relatedProject: "arena_f_ai",
  },
  {
    slug: "local-ai-workbench-and-agent-harness",
    url: "articles/local-ai-workbench-and-agent-harness/",
    cover: null,
    titleEn: "A Local-AI Workbench: Routing, Context, and Skills",
    titleEs: "Un workbench de IA local: enrutamiento, contexto y skills",
    summaryEn:
      "Notes on local-model execution, model routing, context organization, and designing an agent harness around a single source of truth.",
    summaryEs:
      "Notas sobre ejecución de modelos locales, enrutamiento de modelos, organización del contexto y diseño de un harness de agentes con una única fuente de verdad.",
    date: "2026-12-05",
    tags: ["ia-local", "agentes", "contexto"],
    relatedProject: "LLM workbench & agent harness",
  },
  {
    slug: "azaryahu-backtest-trustworthiness",
    url: "articles/azaryahu-backtest-trustworthiness/",
    cover: null,
    titleEn: "Backtest Trustworthiness: Evidence Before Performance",
    titleEs: "Confiabilidad del backtest: evidencia antes que rendimiento",
    summaryEn:
      "How a private algorithmic-trading research system separates provenance, failure modes, and persistent-account simulation from performance claims.",
    summaryEs:
      "Cómo un sistema privado de investigación de trading algorítmico separa la procedencia, los modos de fallo y la simulación de cuenta persistente de las afirmaciones de rendimiento.",
    date: "2026-11-24",
    tags: ["algorithmic-trading", "backtesting", "evidence"],
    relatedProject: "Azaryahu",
  },
];

const sortedArticles = [...articles].sort((a, b) => b.date.localeCompare(a.date));

export { articles, sortedArticles };

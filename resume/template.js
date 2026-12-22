const A4_WIDTH = 595.28;
const MARGIN_X = 44;
const CONTENT_WIDTH = A4_WIDTH - MARGIN_X * 2;

// Paper, rule, ink and accent mirror DESIGN.md.
const COLORS = {
  paper: "#f5f2ed",
  ink: "#1a1d21",
  secondary: "#57595a",
  accent: "#066e70",
  ruleSoft: "#b9b6b0",
};

const LABELS = {
  en: {
    experience: "Experience",
    work: "Selected work",
    skills: "Skills & technologies",
    certifications: "Certifications",
    education: "Education",
    present: "Present",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  },
  es: {
    experience: "Experiencia",
    work: "Trabajo seleccionado",
    skills: "Habilidades y tecnologías",
    certifications: "Certificaciones",
    education: "Educación",
    present: "Presente",
    months: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
  },
};

const displayUrl = (url) =>
  String(url)
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/$/, "");

const formatDate = (value, labels) => {
  if (!value) return "";
  if (value === "present") return labels.present;
  const [year, month] = String(value).split("-");
  if (!month) return year;
  const name = labels.months[Number(month) - 1];
  return name ? `${name} ${year}` : year;
};

const formatRange = (start, end, labels) => {
  const from = formatDate(start, labels);
  const to = formatDate(end, labels);
  return [from, to].filter(Boolean).join(" — ");
};

const contactLine = (parts) =>
  parts
    .filter((part) => part.text)
    .flatMap((part, index) => {
      const node = part.link
        ? { text: part.text, link: part.link, color: COLORS.accent }
        : { text: part.text, color: COLORS.secondary };
      return index === 0 ? [node] : [{ text: "  ·  ", color: COLORS.secondary }, node];
    });

const contactLines = (contact) =>
  [
    contactLine([
      { text: contact.location },
      { text: contact.phone },
      { text: contact.email, link: contact.email ? `mailto:${contact.email}` : null },
    ]),
    contactLine([
      { text: contact.linkedin ? displayUrl(contact.linkedin) : "", link: contact.linkedin },
      { text: contact.github ? displayUrl(contact.github) : "", link: contact.github },
      { text: contact.website ? displayUrl(contact.website) : "", link: contact.website },
    ]),
  ].filter((line) => line.length);

const sectionHead = (number, title) => ({
  stack: [
    {
      columns: [
        { width: 22, text: number, style: "sectionNumber" },
        { width: "*", text: title.toUpperCase(), style: "sectionTitle" },
      ],
      columnGap: 4,
    },
    {
      canvas: [
        {
          type: "line",
          x1: 0,
          y1: 0,
          x2: CONTENT_WIDTH,
          y2: 0,
          lineWidth: 0.5,
          lineColor: COLORS.ruleSoft,
        },
      ],
      margin: [0, 4, 0, 0],
    },
  ],
  margin: [0, 15, 0, 7],
});

const entryHeading = (title, right, labels) => ({
  columns: [
    { width: "*", text: title, style: "entryTitle" },
    { width: "auto", text: right, style: "meta", alignment: "right", margin: [8, 1, 0, 0] },
  ],
});

const experienceEntry = (entry, labels) => ({
  unbreakable: true,
  margin: [0, 0, 0, 9],
  stack: [
    entryHeading(entry.role.toUpperCase(), formatRange(entry.start, entry.end, labels)),
    entry.organization || entry.location
      ? {
          text: [
            entry.organization ? { text: entry.organization, color: COLORS.accent } : null,
            entry.organization && entry.location ? { text: "  ·  ", color: COLORS.secondary } : null,
            entry.location ? { text: entry.location, color: COLORS.secondary } : null,
          ].filter(Boolean),
          style: "entrySub",
          margin: [0, 1, 0, 0],
        }
      : null,
    entry.summary ? { text: entry.summary, style: "body", margin: [0, 3, 0, 0] } : null,
    entry.highlights.length
      ? { ul: entry.highlights, style: "body", margin: [0, 2, 0, 0] }
      : null,
  ].filter(Boolean),
});

const projectEntry = (project) => ({
  unbreakable: true,
  margin: [0, 0, 0, 9],
  stack: [
    entryHeading(
      [
        project.url
          ? {
              text: project.title,
              link: project.url,
              color: COLORS.ink,
              decoration: "underline",
            }
          : { text: project.title },
      ],
      project.technologies.join(" · ")
    ),
    project.role ? { text: project.role, style: "entrySub", margin: [0, 1, 0, 0] } : null,
    project.description ? { text: project.description, style: "body", margin: [0, 3, 0, 0] } : null,
  ].filter(Boolean),
});

const skillsBlock = (skills) => ({
  table: {
    widths: [140, "*"],
    body: skills.map((skill) => [
      { text: skill.group.toUpperCase(), style: "skillGroup", margin: [0, 2, 0, 2] },
      { text: skill.items.join(" · "), style: "skillItems", margin: [0, 2, 0, 2] },
    ]),
  },
  layout: "noBorders",
});

const certificationEntry = (certification) => ({
  unbreakable: true,
  margin: [0, 0, 0, 5],
  columns: [
    { width: 34, text: certification.year, style: "meta", margin: [0, 1, 0, 0] },
    {
      width: "*",
      text: [
        {
          text: certification.title,
          link: certification.url,
          color: COLORS.ink,
          decoration: "underline",
          bold: true,
        },
        { text: `  —  ${certification.issuer}`, color: COLORS.secondary },
      ],
      style: "body",
    },
  ],
});

const educationEntry = (entry, labels) => ({
  unbreakable: true,
  margin: [0, 0, 0, 9],
  stack: [
    entryHeading(entry.degree.toUpperCase(), formatRange(entry.start, entry.end, labels)),
    entry.institution || entry.location
      ? {
          text: [
            entry.institution ? { text: entry.institution, color: COLORS.accent } : null,
            entry.institution && entry.location ? { text: "  ·  ", color: COLORS.secondary } : null,
            entry.location ? { text: entry.location, color: COLORS.secondary } : null,
          ].filter(Boolean),
          style: "entrySub",
          margin: [0, 1, 0, 0],
        }
      : null,
    entry.summary ? { text: entry.summary, style: "body", margin: [0, 3, 0, 0] } : null,
  ].filter(Boolean),
});

const buildResumeDocDefinition = ({ lang, data }) => {
  const labels = LABELS[lang];
  const sections = [
    {
      title: labels.experience,
      nodes: data.experience.map((entry) => experienceEntry(entry, labels)),
    },
    {
      title: labels.work,
      nodes: data.projects.map(projectEntry),
    },
    {
      title: labels.skills,
      nodes: data.skills.length ? [skillsBlock(data.skills)] : [],
    },
    {
      title: labels.certifications,
      nodes: data.certifications.map(certificationEntry),
    },
    {
      title: labels.education,
      nodes: data.education.map((entry) => educationEntry(entry, labels)),
    },
  ].filter((section) => section.nodes.length);

  const headerStack = [
    { text: data.name.toUpperCase(), style: "name" },
    { text: data.gloss.toUpperCase(), style: "gloss", margin: [0, 5, 0, 0] },
  ];
  contactLines(data.contact).forEach((line, index) => {
    headerStack.push({
      text: line,
      style: "contact",
      margin: [0, index === 0 ? 10 : 3, 0, 0],
    });
  });

  const headerColumns = [{ width: "*", stack: headerStack }];
  if (data.photo) {
    headerColumns.push({
      width: 78,
      image: "photo",
      fit: [78, 78],
      margin: [18, 0, 0, 0],
    });
  }

  const content = [
    { columns: headerColumns, columnGap: 0 },
    {
      canvas: [
        {
          type: "line",
          x1: 0,
          y1: 0,
          x2: CONTENT_WIDTH,
          y2: 0,
          lineWidth: 1,
          lineColor: COLORS.ink,
        },
      ],
      margin: [0, 11, 0, 0],
    },
    { text: data.summary, style: "body", margin: [0, 11, 0, 0] },
  ];

  sections.forEach((section, index) => {
    const head = sectionHead(String(index + 1).padStart(2, "0"), section.title);
    // Keep a section head on the same page as its first entry.
    content.push({ unbreakable: true, stack: [head, section.nodes[0]] });
    content.push(...section.nodes.slice(1));
  });

  return {
    pageSize: "A4",
    pageMargins: [MARGIN_X, 42, MARGIN_X, 46],
    background: (currentPage, pageSize) => ({
      canvas: [
        {
          type: "rect",
          x: 0,
          y: 0,
          w: pageSize.width,
          h: pageSize.height,
          color: COLORS.paper,
        },
      ],
    }),
    images: data.photo ? { photo: data.photo } : {},
    defaultStyle: {
      font: "Inter",
      fontSize: 9.2,
      lineHeight: 1.32,
      color: COLORS.ink,
    },
    styles: {
      name: {
        font: "SpaceGrotesk",
        fontSize: 25,
        bold: true,
        lineHeight: 1,
      },
      gloss: {
        font: "SpaceGrotesk",
        fontSize: 8.6,
        color: COLORS.accent,
        lineHeight: 1.2,
      },
      contact: { fontSize: 8.3, color: COLORS.secondary },
      sectionNumber: {
        font: "SpaceGrotesk",
        fontSize: 9,
        bold: true,
        color: COLORS.accent,
      },
      sectionTitle: {
        font: "SpaceGrotesk",
        fontSize: 10.4,
        bold: true,
      },
      entryTitle: {
        font: "SpaceGrotesk",
        fontSize: 9.8,
        bold: true,
      },
      entrySub: { fontSize: 8.8, color: COLORS.accent },
      meta: {
        font: "SpaceGrotesk",
        fontSize: 7.6,
        color: COLORS.secondary,
      },
      skillGroup: {
        fontSize: 7.4,
        bold: true,
        color: COLORS.secondary,
      },
      skillItems: { fontSize: 9 },
      body: { fontSize: 9.2 },
    },
    footer: (currentPage, pageCount) => ({
      margin: [MARGIN_X, 16, MARGIN_X, 0],
      columns: [
        { text: `${data.name.toUpperCase()} — CV`, style: "meta" },
        { text: `${currentPage} / ${pageCount}`, style: "meta", alignment: "right" },
      ],
    }),
    content,
  };
};

export { buildResumeDocDefinition };

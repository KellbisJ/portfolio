const MONTHS_ES = [
  "ene", "feb", "mar", "abr", "may", "jun",
  "jul", "ago", "sep", "oct", "nov", "dic",
];
const MONTHS_EN = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const formatArticleDate = (isoDate, isEs) => {
  const [year, month, day] = String(isoDate).split("-");
  const monthLabel = (isEs ? MONTHS_ES : MONTHS_EN)[Number(month) - 1];
  if (!year || !monthLabel || !day) return isoDate;
  return `${Number(day)} ${monthLabel} ${year}`;
};

export { formatArticleDate };

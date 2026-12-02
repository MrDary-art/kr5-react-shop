export const formatPrice = (value) => new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0
}).format(value);

export const imageUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^images\//, "")}`;

export const dateLabel = (value) => new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long"
}).format(new Date(`${value}T12:00:00`));

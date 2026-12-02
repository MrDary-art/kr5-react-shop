export function StarIcon({ filled = true }) {
  return (
    <svg className="star-icon" viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="m10 1.8 2.47 5.01 5.53.8-4 3.9.95 5.5L10 14.4 5.05 17l.95-5.5-4-3.9 5.53-.8L10 1.8Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export default function RatingStars({ value, count = 5 }) {
  const rounded = Math.round(value);
  return (
    <span className="rating" aria-label={`Рейтинг ${value} из ${count}`}>
      <span className="rating__stars" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => <StarIcon key={index} filled={index < rounded} />)}
      </span>
      <span>{value.toFixed(1)}</span>
    </span>
  );
}

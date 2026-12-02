import { Link } from "react-router";

export default function NotFoundPage() {
  return <main className="page-shell section-block"><div className="empty-state"><h1>Такой страницы нет</h1><p>Похоже, этот маршрут не вырос в нашем саду.</p><Link className="button button--primary" to="/">На главную</Link></div></main>;
}

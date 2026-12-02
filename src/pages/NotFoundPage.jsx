import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <main className="container">
      <h2>404 – Nie znaleziono strony</h2>
      <Link to="/students">Wróć do panelu studentów</Link>
    </main>
  );
}
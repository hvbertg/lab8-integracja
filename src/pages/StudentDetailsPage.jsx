import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { studentsApi } from "../api/studentsApi";

export default function StudentDetailsPage() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadStudent() {
      setStatus("loading");
      setError("");
      try {
        const data = await studentsApi.getById(id, {
          signal: controller.signal,
        });
        setStudent(data);
        setStatus("data");
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.status === 404 ? "Student nie istnieje." : err.message);
        setStatus("error");
      }
    }

    loadStudent();
    return () => controller.abort();
  }, [id]);

  if (status === "loading") return <main className="container"><p>Ładowanie...</p></main>;
  if (status === "error") {
    return (
      <main className="container">
        <p role="alert" className="error">{error}</p>
        <Link to="/students">← Wróć do listy</Link>
      </main>
    );
  }

  return (
    <main className="container">
      <article className="student-details">
        <h2>{student.fullName}</h2>
        <p><strong>ID:</strong> {student.id}</p>
        <p><strong>E-mail:</strong> {student.email}</p>
        <p><strong>Miasto:</strong> {student.city}</p>
        <p><strong>Kierunek:</strong> {student.fieldOfStudy}, rok {student.year}</p>
        <p><strong>Status:</strong> {student.active ? "Aktywny" : "Nieaktywny"}</p>
        <div className="toolbar">
          <Link to={`/students/${student.id}/edit`}>Edytuj</Link>
          <Link to="/students">← Wróć do listy</Link>
        </div>
      </article>
    </main>
  );
}
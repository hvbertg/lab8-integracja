import { Link } from "react-router";

export default function StudentCard({
  student,
  onSelect,
  onDelete,
  onToggleActive,
  isDeleting,
  isToggling,
}) {
  return (
    <article className="student-card">
      <h2>{student.fullName}</h2>
      <p>{student.email}</p>
      <p>{student.city}</p>
      <p>{student.fieldOfStudy}, rok {student.year}</p>

      <div className="card-actions">
        <label>
          <input
            type="checkbox"
            checked={student.active}
            disabled={isToggling}
            onChange={() => onToggleActive(student.id)}
          />
          Aktywny
        </label>

        <button type="button" onClick={() => onSelect(student.id)}>
          Szczegóły
        </button>

        <Link to={`/students/${student.id}/edit`}>Edytuj</Link>

        <button
          type="button"
          disabled={isDeleting}
          aria-label={`Usuń ${student.fullName}`}
          onClick={() => onDelete(student.id)}
        >
          {isDeleting ? "Usuwanie..." : "Usuń"}
        </button>
      </div>
    </article>
  );
}
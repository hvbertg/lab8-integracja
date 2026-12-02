export default function StudentDetails({ student }) {
  if (!student) {
    return <p>Wybierz studenta, aby zobaczyć szczegóły.</p>;
  }

  return (
    <aside className="student-details">
      <h3>Szczegóły: {student.fullName}</h3>
      <p><strong>E-mail:</strong> {student.email}</p>
      <p><strong>Miasto:</strong> {student.city}</p>
      <p><strong>Kierunek:</strong> {student.fieldOfStudy}</p>
      <p><strong>Rok:</strong> {student.year}</p>
      <p><strong>Status:</strong> {student.active ? "Aktywny" : "Nieaktywny"}</p>
      <p><strong>Dodano:</strong> {new Date(student.createdAt).toLocaleString("pl-PL")}</p>
    </aside>
  );
}
import StudentCard from "./StudentCard";

export default function StudentList({
  students,
  hasActiveFilters,
  onSelect,
  onDelete,
  onToggleActive,
  deletingId,
  togglingId,
}) {
  if (students.length === 0) {
    return (
      <p>{hasActiveFilters ? "Brak wyników dla podanych filtrów." : "Brak studentów."}</p>
    );
  }

  return (
    <section className="student-list">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          onSelect={onSelect}
          onDelete={onDelete}
          onToggleActive={onToggleActive}
          isDeleting={deletingId === student.id}
          isToggling={togglingId === student.id}
        />
      ))}
    </section>
  );
}
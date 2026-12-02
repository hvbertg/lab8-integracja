export function filterAndSortStudents(students, { searchQuery, fieldOfStudy, order }) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = students.filter((student) => {
    const matchesQuery =
      !normalizedQuery ||
      student.fullName.toLowerCase().includes(normalizedQuery);
    const matchesField =
      !fieldOfStudy || student.fieldOfStudy === fieldOfStudy;

    return matchesQuery && matchesField;
  });

  return [...filtered].sort((a, b) => {
    const comparison = a.fullName.localeCompare(b.fullName, "pl");
    return order === "asc" ? comparison : -comparison;
  });
}
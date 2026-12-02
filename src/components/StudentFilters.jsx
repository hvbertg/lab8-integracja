export default function StudentFilters({ query, onUpdate }) {
  return (
    <section className="filters">
      <input
        type="text"
        placeholder="Filtruj po mieście..."
        value={query.city}
        onChange={(e) => onUpdate({ city: e.target.value })}
      />

      <input
        type="text"
        placeholder="Filtruj po kierunku..."
        value={query.fieldOfStudy}
        onChange={(e) => onUpdate({ fieldOfStudy: e.target.value })}
      />

      <select
        value={query.sort}
        onChange={(e) => onUpdate({ sort: e.target.value })}
      >
        <option value="fullName">Sortuj: Imię i nazwisko</option>
        <option value="city">Sortuj: Miasto</option>
        <option value="year">Sortuj: Rok</option>
        <option value="createdAt">Sortuj: Data dodania</option>
      </select>

      <select
        value={query.order}
        onChange={(e) => onUpdate({ order: e.target.value })}
      >
        <option value="asc">Rosnąco (A–Z)</option>
        <option value="desc">Malejąco (Z–A)</option>
      </select>
    </section>
  );
}
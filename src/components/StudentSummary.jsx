export default function StudentSummary({ total, page, pages }) {
  return (
    <section className="summary" aria-label="Podsumowanie">
      <p>Łącznie studentów: <strong>{total}</strong></p>
      <p>Strona: <strong>{page}</strong> z <strong>{Math.max(1, pages)}</strong></p>
    </section>
  );
}
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { studentsApi } from "../api/studentsApi";
import { buildQueryString } from "../utils/queryString";
import { toStudentPayload, toFieldErrors } from "../utils/studentPayload";
import StudentSummary from "../components/StudentSummary";
import StudentFilters from "../components/StudentFilters";
import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";

function positiveInt(value, fallback) {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : fallback;
}

export default function StudentsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [pageData, setPageData] = useState({
    items: [],
    page: 1,
    limit: 10,
    total: 0,
    pages: 0,
  });
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("idle");
  const [formError, setFormError] = useState("");
  const [serverErrors, setServerErrors] = useState({});

  const [deletingId, setDeletingId] = useState(null);
  const [togglingId, setTogglingId] = useState(null);
  const [actionError, setActionError] = useState("");

  const query = {
    city: searchParams.get("city") ?? "",
    fieldOfStudy: searchParams.get("fieldOfStudy") ?? "",
    sort: searchParams.get("sort") ?? "fullName",
    order: searchParams.get("order") ?? "asc",
    page: positiveInt(searchParams.get("page"), 1),
    limit: positiveInt(searchParams.get("limit"), 10),
  };

  const queryString = buildQueryString(query);
  const hasActiveFilters = Boolean(query.city.trim() || query.fieldOfStudy.trim());

  function updateQuery(changes) {
    const next = { ...query, ...changes };
    if (!("page" in changes)) next.page = 1;
    setSearchParams(buildQueryString(next));
  }

  useEffect(() => {
    const controller = new AbortController();

    async function loadStudents() {
      setStatus("loading");
      setError("");
      try {
        const data = await studentsApi.list(queryString, {
          signal: controller.signal,
        });
        setPageData(data);
        setStatus("data");
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message);
        setStatus("error");
      }
    }

    loadStudents();
    return () => controller.abort();
  }, [queryString, reloadKey]);

  async function handleAdd(form) {
    setFormStatus("saving");
    setFormError("");
    setServerErrors({});
    try {
      await studentsApi.create(toStudentPayload(form));
      setFormStatus("success");
      setReloadKey((k) => k + 1);
      return true;
    } catch (err) {
      setFormStatus("error");
      setFormError(err.message);
      setServerErrors(toFieldErrors(err));
      return false;
    }
  }

  async function handleToggleActive(id) {
    const student = pageData.items.find((s) => s.id === id);
    if (!student) return;
    setTogglingId(id);
    setActionError("");
    try {
      await studentsApi.patch(id, { active: !student.active });
      setReloadKey((k) => k + 1);
    } catch (err) {
      setActionError(err.message);
    } finally {
      setTogglingId(null);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Czy na pewno usunąć studenta?")) return;
    setDeletingId(id);
    setActionError("");
    try {
      await studentsApi.remove(id);
      setReloadKey((k) => k + 1);
    } catch (err) {
      if (err.status === 404) {
        setActionError("Student nie istnieje lub został już usunięty.");
      } else {
        setActionError(err.message);
      }
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="container">
      <div className="toolbar">
        <button type="button" onClick={() => setIsFormOpen((open) => !open)}>
          {isFormOpen ? "Ukryj formularz" : "Dodaj studenta"}
        </button>
      </div>

      {isFormOpen && (
        <section>
          {formError && <p role="alert" className="error">{formError}</p>}
          <StudentForm
            onSubmit={handleAdd}
            serverErrors={serverErrors}
            saving={formStatus === "saving"}
            submitLabel="Dodaj studenta"
          />
        </section>
      )}

      <StudentSummary
        total={pageData.total}
        page={pageData.page}
        pages={pageData.pages}
      />

      <StudentFilters query={query} onUpdate={updateQuery} />

      {actionError && <p role="alert" className="error">{actionError}</p>}

      {status === "loading" && <p>Ładowanie studentów...</p>}

      {status === "error" && (
        <section role="alert">
          <p className="error">{error}</p>
          <button type="button" onClick={() => setReloadKey((v) => v + 1)}>
            Spróbuj ponownie
          </button>
        </section>
      )}

      {status === "data" && (
        <>
          <StudentList
            students={pageData.items}
            hasActiveFilters={hasActiveFilters}
            onSelect={(id) => navigate(`/students/${id}`)}
            onDelete={handleDelete}
            onToggleActive={handleToggleActive}
            deletingId={deletingId}
            togglingId={togglingId}
          />

          <div className="toolbar">
            <button
              type="button"
              disabled={pageData.page <= 1}
              onClick={() => updateQuery({ page: pageData.page - 1 })}
            >
              ← Poprzednia
            </button>
            <span>
              Strona {pageData.page} z {Math.max(1, pageData.pages)}
            </span>
            <button
              type="button"
              disabled={pageData.page >= pageData.pages}
              onClick={() => updateQuery({ page: pageData.page + 1 })}
            >
              Następna →
            </button>
          </div>
        </>
      )}
    </main>
  );
}
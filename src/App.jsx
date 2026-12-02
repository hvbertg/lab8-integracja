import { BrowserRouter, Routes, Route, NavLink, Navigate } from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StudentsPage from "./pages/StudentsPage";
import StudentDetailsPage from "./pages/StudentDetailsPage";
import EditStudentPage from "./pages/EditStudentPage";
import NotFoundPage from "./pages/NotFoundPage";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <Header title="Panel studentów (API)" />
      <nav className="main-nav">
        <NavLink to="/students">Studenci</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/students" replace />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/students/:id" element={<StudentDetailsPage />} />
        <Route path="/students/:id/edit" element={<EditStudentPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
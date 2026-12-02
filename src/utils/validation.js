export function validateStudent(form, existingEmails = []) {
  const errors = {};
  const trimmedName = form.fullName.trim();
  const trimmedEmail = form.email.trim();

  if (!trimmedName) {
    errors.fullName = "Imię i nazwisko są wymagane.";
  } else if (trimmedName.length < 3) {
    errors.fullName = "Imię i nazwisko jest zbyt krótkie.";
  } else if (trimmedName.length > 120) {
    errors.fullName = "Imię i nazwisko jest zbyt długie.";
  }

  if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
    errors.email = "Podaj poprawny adres e-mail.";
  } else if (
    existingEmails.some((email) => email.toLowerCase() === trimmedEmail.toLowerCase())
  ) {
    errors.email = "Student z takim adresem e-mail już istnieje.";
  }

  if (!form.city.trim()) {
    errors.city = "Miasto jest wymagane.";
  }

  if (!form.fieldOfStudy.trim()) {
    errors.fieldOfStudy = "Kierunek jest wymagany.";
  }

  const year = Number(form.year);
  if (!Number.isInteger(year) || year < 1 || year > 5) {
    errors.year = "Rok musi należeć do zakresu 1-5.";
  }

  return errors;
}
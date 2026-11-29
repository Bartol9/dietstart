'use strict';
// Lokalna kolejka. Nie wysyła danych do żadnej usługi.
window.dataLayer = window.dataLayer || [];
const form = document.getElementById('lead-form');
const submit = document.getElementById('submit-lead');
const status = document.getElementById('form-status');
const nameField = document.getElementById('first-name');
const emailField = document.getElementById('email');
let started = false;
let completed = false;

// Każde kliknięcie CTA ma własny sygnał i lokalizację.
document.querySelectorAll('[data-cta-location]').forEach(cta => {
  cta.addEventListener('click', () => {
    window.dataLayer.push({event: 'cta_click', cta_location: cta.dataset.ctaLocation});
  });
});

// Pierwsza zmiana wartości dowolnego pola, nie samo ustawienie fokusu.
function markStart(event) {
  if (started || completed || !event.target.matches('input, select')) return;
  started = true;
  window.dataLayer.push({event: 'form_start', form_id: 'lead-form'});
}
form.addEventListener('input', markStart);
form.addEventListener('change', markStart);

function showError(field, errorId, message) {
  const error = document.getElementById(errorId);
  error.textContent = message;
  error.hidden = !message;
  if (message) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
}

form.addEventListener('submit', event => {
  event.preventDefault(); // Nigdy nie wykonujemy żądania formularza.
  if (completed) return;
  const nameError = nameField.value.trim() ? '' : 'Wpisz fikcyjne imię.';
  const emailError = emailField.value.trim() && emailField.validity.valid ? '' : 'Wpisz poprawny fikcyjny e-mail, np. test@example.com.';
  showError(nameField, 'name-error', nameError);
  showError(emailField, 'email-error', emailError);
  if (nameError || emailError) {
    status.textContent = 'Sprawdź oznaczone pola i spróbuj ponownie.';
    status.classList.add('is-error');
    (nameError ? nameField : emailField).focus();
    return; // Nie ma sukcesu po błędzie.
  }
  completed = true;
  submit.disabled = true;
  status.classList.remove('is-error');
  status.textContent = 'Demonstracja zakończona — dane nie zostały wysłane';
  window.dataLayer.push({event: 'lead_success', form_id: 'lead-form'});
  form.reset(); // Usuwamy wpisane wartości z formularza.
  form.querySelectorAll('input, select').forEach(field => {field.disabled = true;});
});
submit.disabled = false;

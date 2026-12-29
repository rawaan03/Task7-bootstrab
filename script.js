(() => {
  'use strict';
  const modalEl = document.getElementById('bookingModal');
  const form = document.getElementById('bookingForm');
  const success = document.getElementById('bookingSuccess');
  const dateInput = document.getElementById('bookingDate');
  if (!modalEl || !form || !dateInput || !success) return;

  function localToday() {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }
  function updateMinDate() {
    dateInput.min = localToday();
    if (dateInput.value && dateInput.value < dateInput.min) {
      dateInput.setCustomValidity('لا يمكن اختيار تاريخ في الماضي');
    } else {
      dateInput.setCustomValidity('');
    }
  }
  updateMinDate();
  dateInput.addEventListener('input', updateMinDate);
  modalEl.addEventListener('show.bs.modal', () => updateMinDate());

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    updateMinDate();
    form.classList.add('was-validated');
    if (!form.checkValidity()) {
      form.querySelector(':invalid')?.focus();
      return;
    }
    success.classList.remove('d-none');
    form.classList.add('d-none');
  });
  modalEl.addEventListener('hidden.bs.modal', () => {
    form.reset();
    form.classList.remove('was-validated', 'd-none');
    success.classList.add('d-none');
    dateInput.setCustomValidity('');
    updateMinDate();
  });
})();

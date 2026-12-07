import { buildWhatsAppOrderUrl } from "./menu.js";

const WA_PHONE_NUMBER = '62895605576557';

function validateFields({ name, message }) {
  const errors = {};
  if (!name.trim()) {
    errors.name = 'Nama wajib diisi.';
  }
  if (message.trim().length < 5) {
    errors.message = 'Pesan minimal 5 karakter.';
  }
  return errors;
}

export function initContactForm(formEl, feedbackEl) {
  if (!formEl) return;

  formEl.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(formEl);
    const payload = {
      name: String(formData.get('costumer-Name') || ''),
      message: String(formData.get('customer-Notes') || ''),
    };

    const errors = validateFields(payload);
    if (Object.keys(errors).length > 0) {
      if (feedbackEl) {
        feedbackEl.textContent = Object.values(errors).join(' ');
        feedbackEl.dataset.state = 'error';
      }
      return;
    }

    const cleanPayload = {
      name: payload.name.trim(),
      message: payload.message.trim(),
    };

    const waUrl = buildWhatsAppOrderUrl(WA_PHONE_NUMBER, cleanPayload);

    if (feedbackEl) {
      feedbackEl.textContent = `Terima kasih, ${cleanPayload.name}. Mengarahkan ke WhatsApp...`;
      feedbackEl.dataset.state = 'success';
    }

    formEl.reset();
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });
}
import { API } from './api.js';

const form = document.getElementById('f');
const statusEl = document.getElementById('status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  statusEl.textContent = '';
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    statusEl.textContent = 'Completa todos los campos.';
    return;
  }
  try {
    const r = await API.post('/api/contact', { name, email, message });
    statusEl.textContent = `Enviado. ID=${r.id}`;
    form.reset();
  } catch (err) {
    statusEl.textContent = 'Error al enviar.';
    console.error(err);
  }
});
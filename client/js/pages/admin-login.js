/**
 * admin-login.js — Admin authentication page
 */

import { getCurrentUser, loginUser, logoutUser } from '../api.js';

const form = document.getElementById('admin-login-form');
const alertEl = document.getElementById('admin-login-alert');
const emailInput = document.getElementById('admin-email');
const passwordInput = document.getElementById('admin-password');
const togglePasswordBtn = document.getElementById('toggle-admin-password');

const EYE_OPEN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
const EYE_OFF_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>';

if (togglePasswordBtn && passwordInput) {
  togglePasswordBtn.addEventListener('click', () => {
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    togglePasswordBtn.setAttribute('aria-pressed', String(isHidden));
    togglePasswordBtn.setAttribute('aria-label', isHidden ? 'Parolni yashirish' : 'Parolni koʻrsatish');
    togglePasswordBtn.innerHTML = isHidden ? EYE_OFF_SVG : EYE_OPEN_SVG;
  });
}

function showAlert(msg) {
  alertEl.textContent = msg;
  alertEl.classList.add('is-visible');
}

async function init() {
  const user = await getCurrentUser();
  if (user && user.role === 'admin') {
    window.location.replace('/admin/index.html');
    return;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    alertEl.classList.remove('is-visible');

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    if (!email || !password) {
      showAlert('Email va parolni kiriting.');
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Tekshirilmoqda...';

    try {
      const loggedIn = await loginUser({ email, password });
      if (loggedIn.role !== 'admin') {
        await logoutUser();
        showAlert('Sizda admin paneliga kirish huquqi yoʻq.');
        btn.disabled = false;
        btn.textContent = orig;
        return;
      }
      window.location.href = '/admin/index.html';
    } catch (err) {
      showAlert(err.message || 'Kirishda xatolik yuz berdi.');
      btn.disabled = false;
      btn.textContent = orig;
    }
  });
}

init();

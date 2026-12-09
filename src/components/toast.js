let toastTimer = null;

export function showToast(message) {
  const el = document.getElementById('app-toast');
  if (!el) return;
  const textEl = document.getElementById('app-toast-text');
  if (textEl) textEl.textContent = message;
  el.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2800);
}

export function renderToastContainer() {
  return `
    <div id="app-toast" class="toast" role="status" aria-live="polite" hidden>
      <span id="app-toast-text"></span>
    </div>
  `;
}

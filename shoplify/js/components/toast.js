// =========================================
// SHOPLIFY — Toast Notifications
// =========================================
const Toast = (() => {
  let container;
  const init = () => {
    if (container) return;
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  };
  const show = (title, message = '', type = 'success', duration = 3000) => {
    init();
    const icons = { success: 'fa-check-circle', error: 'fa-times-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `
      <i class="fas ${icons[type] || icons.info} toast__icon"></i>
      <div class="toast__content">
        <div class="toast__title">${title}</div>
        ${message ? `<div class="toast__message">${message}</div>` : ''}
      </div>
      <button class="toast__close" onclick="this.parentElement.remove()">&times;</button>
      <div class="toast__progress" style="animation-duration:${duration}ms"></div>
    `;
    container.appendChild(toast);
    setTimeout(() => { if (toast.parentElement) toast.style.animation = 'fadeIn 0.3s ease reverse forwards'; setTimeout(() => toast.remove(), 300); }, duration);
  };
  return { show, success: (t,m) => show(t,m,'success'), error: (t,m) => show(t,m,'error'), warning: (t,m) => show(t,m,'warning'), info: (t,m) => show(t,m,'info') };
})();

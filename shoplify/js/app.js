// =========================================
// SHOPLIFY — App Initialization
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  // Apply saved theme
  const theme = ShoplifyData.getTheme();
  document.documentElement.setAttribute('data-theme', theme);

  // Render shared components
  Header.render();
  Footer.render();
});

// ---- Utility: Format currency ----
function formatRM(amount) {
  return 'RM' + parseFloat(amount).toFixed(2);
}

// ---- Utility: Get URL params ----
function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

// ---- Utility: Stars HTML ----
function starsHTML(rating, size = 'sm') {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let html = '';
  for (let i = 0; i < 5; i++) {
    if (i < full) html += '<i class="fas fa-star"></i>';
    else if (i === full && half) html += '<i class="fas fa-star-half-alt"></i>';
    else html += '<i class="fas fa-star empty"></i>';
  }
  return `<span class="stars">${html}</span>`;
}

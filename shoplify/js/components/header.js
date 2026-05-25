// =========================================
// SHOPLIFY — Header Component
// =========================================
const Header = (() => {
  const render = (containerId = 'header-root') => {
    const el = document.getElementById(containerId);
    if (!el) return;
    const user = ShoplifyData.getCurrentUser();
    const cartCount = ShoplifyData.getCartCount();
    const theme = ShoplifyData.getTheme();

    el.innerHTML = `
    <header class="header" id="main-header">
      <div class="header__inner">
        <button class="header__mobile-toggle" id="mobile-menu-btn" aria-label="Menu"><i class="fas fa-bars"></i></button>
        <a href="index.html" class="header__logo"><i class="fas fa-shopping-bag"></i> Shoplify</a>
        <div class="header__search" id="header-search">
          <input type="text" class="header__search-input" id="search-input" placeholder="Search for products..." autocomplete="off">
          <button class="header__search-btn" id="search-btn"><i class="fas fa-search"></i> Search</button>
          <div class="search-suggestions" id="search-suggestions"></div>
        </div>
        <div class="header__actions">
          <button class="theme-toggle" id="theme-toggle" title="Toggle dark mode"><i class="fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}"></i></button>
          <a href="cart.html" class="header__action-btn" id="cart-btn" title="Cart">
            <i class="fas fa-shopping-cart"></i>
            ${cartCount > 0 ? `<span class="badge--count" id="cart-badge">${cartCount}</span>` : ''}
          </a>
          ${user ? `
            <div style="position:relative">
              <button class="header__user-btn" id="user-menu-btn">
                <span class="avatar avatar--sm">${user.name.charAt(0).toUpperCase()}</span>
                <span>${user.name.split(' ')[0]}</span>
                <i class="fas fa-chevron-down" style="font-size:10px"></i>
              </button>
              <div class="user-dropdown" id="user-dropdown">
                ${user.role === 'admin' ? '<a href="admin.html" class="user-dropdown__item" style="color:var(--color-primary)"><i class="fas fa-cog"></i> Admin Panel</a>' : ''}
                ${user.role === 'seller' ? '<a href="seller.html" class="user-dropdown__item" style="color:var(--color-primary)"><i class="fas fa-store"></i> Seller Centre</a>' : ''}
                ${(user.role === 'admin' || user.role === 'seller') ? '<div class="user-dropdown__divider"></div>' : ''}
                <a href="profile.html" class="user-dropdown__item"><i class="fas fa-user"></i> My Account</a>
                <a href="profile.html?tab=orders" class="user-dropdown__item"><i class="fas fa-box"></i> My Orders</a>
                <a href="profile.html?tab=wishlist" class="user-dropdown__item"><i class="fas fa-heart"></i> Wishlist</a>
                <div class="user-dropdown__divider"></div>
                <div class="user-dropdown__item" id="logout-btn"><i class="fas fa-sign-out-alt"></i> Logout</div>
              </div>
            </div>
          ` : `
            <a href="auth.html" class="header__user-btn"><i class="fas fa-user"></i> <span>Login</span></a>
          `}
        </div>
      </div>
    </header>
    <nav class="category-bar hide-mobile" id="category-bar">
      <div class="category-bar__inner">
        <a href="index.html" class="category-bar__item"><i class="fas fa-home"></i> Home</a>
        ${ShoplifyData.categories.map(c => `<a href="products.html?category=${c.id}" class="category-bar__item"><i class="${c.icon}"></i> ${c.name}</a>`).join('')}
        <a href="products.html?flash=true" class="category-bar__item" style="color:var(--color-accent)"><i class="fas fa-bolt"></i> Flash Deals</a>
      </div>
    </nav>
    <!-- Mobile Nav -->
    <div class="mobile-nav-overlay" id="mobile-nav-overlay"></div>
    <nav class="mobile-nav" id="mobile-nav">
      <div class="mobile-nav__header">
        <span style="font-weight:700;font-size:var(--fs-lg)"><i class="fas fa-shopping-bag"></i> Shoplify</span>
        <button class="mobile-nav__close" id="mobile-nav-close"><i class="fas fa-times"></i></button>
      </div>
      ${user ? `<div class="mobile-nav__user"><span class="avatar">${user.name.charAt(0)}</span><div><div style="font-weight:600">${user.name}</div><div style="font-size:var(--fs-xs);color:var(--text-tertiary)">${user.email}</div></div></div>` : ''}
      <a href="index.html" class="mobile-nav__item"><i class="fas fa-home"></i> Home</a>
      ${ShoplifyData.categories.map(c => `<a href="products.html?category=${c.id}" class="mobile-nav__item"><i class="${c.icon}"></i> ${c.name}</a>`).join('')}
      <div class="mobile-nav__divider"></div>
      <a href="cart.html" class="mobile-nav__item"><i class="fas fa-shopping-cart"></i> Cart (${cartCount})</a>
      ${user ? `
        ${user.role === 'admin' ? '<a href="admin.html" class="mobile-nav__item" style="color:var(--color-primary)"><i class="fas fa-cog"></i> Admin Panel</a>' : ''}
        ${user.role === 'seller' ? '<a href="seller.html" class="mobile-nav__item" style="color:var(--color-primary)"><i class="fas fa-store"></i> Seller Centre</a>' : ''}
        <a href="profile.html" class="mobile-nav__item"><i class="fas fa-user"></i> My Account</a>
        <a href="profile.html?tab=orders" class="mobile-nav__item"><i class="fas fa-box"></i> Orders</a>
        <div class="mobile-nav__divider"></div>
        <div class="mobile-nav__item" id="mobile-logout"><i class="fas fa-sign-out-alt"></i> Logout</div>
      ` : `<a href="auth.html" class="mobile-nav__item"><i class="fas fa-sign-in-alt"></i> Login / Register</a>`}
    </nav>`;

    bindEvents();
  };

  const bindEvents = () => {
    // Mobile menu
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileOverlay = document.getElementById('mobile-nav-overlay');
    const mobileClose = document.getElementById('mobile-nav-close');
    const toggleMobile = (show) => { mobileNav?.classList.toggle('active', show); mobileOverlay?.classList.toggle('active', show); };
    mobileBtn?.addEventListener('click', () => toggleMobile(true));
    mobileClose?.addEventListener('click', () => toggleMobile(false));
    mobileOverlay?.addEventListener('click', () => toggleMobile(false));

    // User dropdown
    const userBtn = document.getElementById('user-menu-btn');
    const userDropdown = document.getElementById('user-dropdown');
    userBtn?.addEventListener('click', (e) => { e.stopPropagation(); userDropdown?.classList.toggle('active'); });
    document.addEventListener('click', () => userDropdown?.classList.remove('active'));

    // Logout
    document.getElementById('logout-btn')?.addEventListener('click', () => { ShoplifyData.logout(); window.location.href = 'index.html'; });
    document.getElementById('mobile-logout')?.addEventListener('click', () => { ShoplifyData.logout(); window.location.href = 'index.html'; });

    // Theme toggle
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      const t = ShoplifyData.toggleTheme();
      document.querySelector('#theme-toggle i').className = t === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    });

    // Search
    const searchInput = document.getElementById('search-input');
    const suggestions = document.getElementById('search-suggestions');
    let debounce;
    searchInput?.addEventListener('input', (e) => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        const q = e.target.value.trim();
        if (q.length < 2) { suggestions.classList.remove('active'); return; }
        const results = ShoplifyData.searchProducts(q).slice(0, 8);
        if (!results.length) { suggestions.classList.remove('active'); return; }
        suggestions.innerHTML = results.map(p => `<div class="search-suggestion" data-id="${p.id}"><i class="fas fa-search"></i><span class="search-suggestion__text">${p.name.replace(new RegExp('(' + q + ')', 'gi'), '<mark>$1</mark>')}</span></div>`).join('');
        suggestions.classList.add('active');
        suggestions.querySelectorAll('.search-suggestion').forEach(s => {
          s.addEventListener('click', () => { window.location.href = `product-detail.html?id=${s.dataset.id}`; });
        });
      }, 200);
    });
    searchInput?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const q = searchInput.value.trim(); if (q) window.location.href = `products.html?search=${encodeURIComponent(q)}`; } });
    document.getElementById('search-btn')?.addEventListener('click', () => { const q = searchInput?.value.trim(); if (q) window.location.href = `products.html?search=${encodeURIComponent(q)}`; });
    document.addEventListener('click', (e) => { if (!e.target.closest('#header-search')) suggestions?.classList.remove('active'); });

    // Header scroll effect
    window.addEventListener('scroll', () => { document.getElementById('main-header')?.classList.toggle('scrolled', window.scrollY > 10); });
  };

  const updateCartBadge = () => {
    const badge = document.getElementById('cart-badge');
    const count = ShoplifyData.getCartCount();
    if (badge) { badge.textContent = count; badge.style.display = count > 0 ? '' : 'none'; }
    else if (count > 0) {
      const btn = document.getElementById('cart-btn');
      if (btn) { const b = document.createElement('span'); b.className = 'badge--count'; b.id = 'cart-badge'; b.textContent = count; btn.appendChild(b); }
    }
  };

  return { render, updateCartBadge };
})();

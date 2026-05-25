// =========================================
// SHOPLIFY — Product Card Component
// =========================================
const ProductCard = (() => {
  const render = (product, options = {}) => {
    const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
    const wishlisted = ShoplifyData.isWishlisted(product.id);
    const fullStars = Math.floor(product.rating);
    const halfStar = product.rating % 1 >= 0.5;
    let starsHtml = '';
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) starsHtml += '<i class="fas fa-star"></i>';
      else if (i === fullStars && halfStar) starsHtml += '<i class="fas fa-star-half-alt"></i>';
      else starsHtml += '<i class="fas fa-star empty"></i>';
    }
    const formatSold = (n) => n >= 1000 ? (n / 1000).toFixed(1) + 'k' : n;

    return `
    <div class="product-card" data-id="${product.id}" onclick="window.location.href='product-detail.html?id=${product.id}'">
      <div class="product-card__image-wrapper">
        <img class="product-card__image" src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.style.display='none'">
        ${discount > 0 ? `<span class="product-card__badge">-${discount}%</span>` : ''}
        <button class="product-card__wishlist ${wishlisted ? 'active' : ''}" data-wishlist="${product.id}" onclick="event.stopPropagation();ProductCard.toggleWishlist(${product.id},this)">
          <i class="fas fa-heart"></i>
        </button>
      </div>
      <div class="product-card__body">
        <div class="product-card__name">${product.name}</div>
        <div class="product-card__price-row">
          <span class="product-card__price">RM${product.price.toFixed(2)}</span>
          ${product.originalPrice ? `<span class="product-card__original-price">RM${product.originalPrice.toFixed(2)}</span>` : ''}
          ${discount > 0 && options.showDiscount !== false ? `<span class="product-card__discount">-${discount}%</span>` : ''}
        </div>
        <div class="product-card__meta">
          <div class="product-card__rating">${starsHtml} <span style="margin-left:3px">${product.rating}</span></div>
          <span class="product-card__sold">${formatSold(product.sold)} sold</span>
        </div>
        ${options.showLocation !== false ? `<div class="product-card__location"><i class="fas fa-map-marker-alt"></i> ${product.location}</div>` : ''}
      </div>
    </div>`;
  };

  const toggleWishlist = (productId, btn) => {
    ShoplifyData.toggleWishlist(productId);
    const isNow = ShoplifyData.isWishlisted(productId);
    btn.classList.toggle('active', isNow);
    Toast.show(isNow ? 'Added to Wishlist' : 'Removed from Wishlist', '', isNow ? 'success' : 'info');
  };

  const renderGrid = (products, containerId, options = {}) => {
    const el = document.getElementById(containerId);
    if (!el) return;
    if (!products.length) {
      el.innerHTML = `<div class="empty-state"><div class="empty-state__icon"><i class="fas fa-search"></i></div><h3 class="empty-state__title">No products found</h3><p class="empty-state__text">Try adjusting your filters or search terms</p></div>`;
      return;
    }
    el.innerHTML = products.map(p => render(p, options)).join('');
  };

  return { render, renderGrid, toggleWishlist };
})();

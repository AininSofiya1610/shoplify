// =========================================
// SHOPLIFY — Footer Component
// =========================================
const Footer = (() => {
  const render = (containerId = 'footer-root') => {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = `
    <footer class="footer">
      <div class="footer__grid">
        <div class="footer__brand">
          <a href="index.html" class="footer__logo"><i class="fas fa-shopping-bag"></i> Shoplify</a>
          <p class="footer__desc">Your one-stop online shopping destination. Discover millions of products at unbeatable prices with fast delivery and secure payments.</p>
          <div class="footer__social">
            <a href="#" class="footer__social-link"><i class="fab fa-facebook-f"></i></a>
            <a href="#" class="footer__social-link"><i class="fab fa-instagram"></i></a>
            <a href="#" class="footer__social-link"><i class="fab fa-twitter"></i></a>
            <a href="#" class="footer__social-link"><i class="fab fa-tiktok"></i></a>
          </div>
        </div>
        <div>
          <h4 class="footer__column-title">Customer Service</h4>
          <a href="#" class="footer__link">Help Centre</a>
          <a href="#" class="footer__link">How To Buy</a>
          <a href="#" class="footer__link">Shipping & Delivery</a>
          <a href="#" class="footer__link">Return & Refund</a>
          <a href="#" class="footer__link">Contact Us</a>
        </div>
        <div>
          <h4 class="footer__column-title">About Shoplify</h4>
          <a href="#" class="footer__link">About Us</a>
          <a href="#" class="footer__link">Careers</a>
          <a href="#" class="footer__link">Privacy Policy</a>
          <a href="#" class="footer__link">Terms of Service</a>
          <a href="#" class="footer__link">Seller Centre</a>
        </div>
        <div>
          <h4 class="footer__column-title">Payment Methods</h4>
          <div class="footer__payment" style="justify-content:flex-start;flex-wrap:wrap">
            <i class="fab fa-cc-visa"></i><i class="fab fa-cc-mastercard"></i><i class="fab fa-cc-paypal"></i><i class="fab fa-cc-apple-pay"></i><i class="fas fa-money-bill-wave"></i>
          </div>
          <h4 class="footer__column-title" style="margin-top:var(--space-5)">Follow Us</h4>
          <p class="footer__desc" style="font-size:var(--fs-xs)">Download the Shoplify app for exclusive deals and real-time order tracking.</p>
        </div>
      </div>
      <div class="footer__bottom">
        <p class="footer__copyright">&copy; ${new Date().getFullYear()} Shoplify. All rights reserved. Made with <i class="fas fa-heart" style="color:var(--color-accent)"></i></p>
      </div>
    </footer>`;
  };
  return { render };
})();

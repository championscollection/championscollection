
document.addEventListener('DOMContentLoaded', () => {
  const cartCount = document.getElementById('cart-count');
  if (cartCount) {
    const count = Number(localStorage.getItem('cc-cart-count') || 0);
    cartCount.textContent = count;
  }

  document.querySelectorAll('[data-add-cart]').forEach(btn => {
    btn.addEventListener('click', () => {
      const current = Number(localStorage.getItem('cc-cart-count') || 0) + 1;
      localStorage.setItem('cc-cart-count', current);
      if (cartCount) cartCount.textContent = current;
      btn.textContent = 'Added';
      setTimeout(() => btn.textContent = 'Add to Cart', 1200);
    });
  });

  const themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('light');
    });
  }
});

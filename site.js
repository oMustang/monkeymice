document.addEventListener('DOMContentLoaded', () => {
  const menu = document.querySelector('[data-menu]');
  const nav = document.querySelector('[data-nav]');
  const cartKey = 'monkeymice-cart';
  const getCartQuantity = () => Math.min(99, Math.max(0, Number.parseInt(localStorage.getItem(cartKey) || '0', 10) || 0));
  const formatPrice = (quantity) => `$${(99 * quantity).toFixed(2)}`;

  const updateCart = () => {
    const quantity = getCartQuantity();
    const filled = quantity > 0;
    document.querySelectorAll('[data-cart-count]').forEach((count) => {
      count.textContent = String(quantity);
      count.hidden = !filled;
    });
    const emptyState = document.querySelector('[data-cart-empty]');
    const filledState = document.querySelector('[data-cart-filled]');
    if (emptyState) emptyState.hidden = filled;
    if (filledState) filledState.hidden = !filled;
    if (filledState) {
      filledState.querySelector('[data-quantity-value]').textContent = String(quantity);
      filledState.querySelector('[data-line-quantity]').textContent = String(quantity);
      filledState.querySelector('[data-subtotal]').textContent = formatPrice(quantity);
    }
  };

  menu?.addEventListener('click', () => {
    const open = nav?.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(Boolean(open)));
  });

  document.querySelectorAll('.quantity-selector').forEach((selector) => {
    selector.querySelectorAll('[data-qty-change]').forEach((button) => {
      button.addEventListener('click', () => {
        const change = Number(button.dataset.qtyChange);
        const value = selector.querySelector('[data-quantity-value]');
        const onCartPage = Boolean(selector.closest('[data-cart-filled]'));
        const current = onCartPage ? getCartQuantity() : Number.parseInt(value.textContent, 10);
        const next = Math.min(99, Math.max(1, current + change));
        if (onCartPage) {
          localStorage.setItem(cartKey, String(next));
          updateCart();
        } else {
          value.textContent = String(next);
        }
      });
    });
  });

  document.querySelector('[data-add-cart]')?.addEventListener('click', (event) => {
    const selector = event.currentTarget.parentElement.querySelector('.quantity-selector');
    const quantity = Number.parseInt(selector?.querySelector('[data-quantity-value]')?.textContent || '1', 10);
    localStorage.setItem(cartKey, String(quantity));
    window.location.href = 'cart.html';
  });

  document.querySelector('[data-remove-cart]')?.addEventListener('click', () => {
    localStorage.removeItem(cartKey);
    updateCart();
  });

  document.querySelector('[data-checkout]')?.addEventListener('click', () => {
    document.querySelector('#checkout-placeholder')?.showModal();
  });

  document.querySelectorAll('[data-signup]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = form.querySelector('input')?.value.trim();
      if (!email) return;
      form.querySelector('[data-signup-status]').textContent = 'Thanks — you are on the list.';
      form.reset();
    });
  });

  updateCart();
});

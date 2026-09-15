document.addEventListener('DOMContentLoaded', () => {
  const menu = document.querySelector('[data-menu]');
  const nav = document.querySelector('[data-nav]');
  const cartKey = 'monkeymice-cart';
  const getCartQuantity = () => Math.min(99, Math.max(0, Number.parseInt(localStorage.getItem(cartKey) || '0', 10) || 0));
  const formatPrice = (quantity) => `$${(99 * quantity).toFixed(2)}`;

  const productLink = nav?.querySelector('a[href="products.html"]');
  if (productLink) {
    const productMenu = document.createElement('div');
    productMenu.className = 'nav-product-menu';
    productLink.setAttribute('aria-haspopup', 'true');
    productLink.parentNode.insertBefore(productMenu, productLink);
    productMenu.appendChild(productLink);
    productMenu.insertAdjacentHTML('beforeend', `
      <div class="product-mega-dropdown">
        <div class="product-mega-grid" aria-label="Products">
          <article class="mega-product-card">
            <a class="mega-card-link" href="product.html" aria-label="View Marmoset mouse"></a>
            <div class="mega-product-image">
              <img src="assets/MarmosetBlack1.png" alt="Marmoset fingertip mouse">
              <span>26g</span>
            </div>
            <div class="mega-product-name">Marmoset</div>
            <button class="mega-product-add" type="button" data-add-cart aria-label="Add Marmoset to cart">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8h10l1 12H6L7 8Z"/><path d="M9.5 9V6.5a2.5 2.5 0 0 1 5 0V9"/></svg>
            </button>
          </article>
          <article class="mega-product-card mega-product-coming">
            <div class="mega-product-image">
              <svg class="see-no-evil" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M16 13C8 8 3 14 5 21c1 4 4 6 7 6m20-14c8-5 13 1 11 8-1 4-4 6-7 6M14 17c1-7 19-7 20 0l2 12c1 9-6 15-12 15S11 38 12 29l2-12Z"/>
                <path d="M5 27c2-5 5-8 9-9l4-7c1-2 4-1 3 2l-2 5 4-7c1-2 4 0 3 2l-2 5 4-6c1-2 4 0 3 2l-2 6 4-4c2-1 4 1 3 3-5 5-10 8-17 9-7 2-12 0-14-1Z"/>
                <path d="M14 18l5 2m0-2 5 2m0-2 5 2"/>
                <path d="M16 32c2 8 14 8 16 0-4 2-12 2-16 0Z"/>
                <path d="M18 36c4 2 8 2 12 0m-8-3 2 4 2-4"/>
              </svg>
            </div>
            <div class="mega-product-name">Coming soon</div>
          </article>
        </div>
      </div>`);
  }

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

  const productMainImage = document.querySelector('[data-product-main-image]');
  document.querySelectorAll('[data-product-image]').forEach((thumbnail) => {
    thumbnail.addEventListener('click', () => {
      if (!productMainImage) return;
      productMainImage.src = thumbnail.dataset.productImage;
      productMainImage.alt = thumbnail.dataset.productAlt;
      document.querySelectorAll('[data-product-image]').forEach((item) => {
        item.classList.toggle('active', item === thumbnail);
        if (item === thumbnail) item.setAttribute('aria-current', 'true');
        else item.removeAttribute('aria-current');
      });
    });
  });

  document.querySelectorAll('[data-add-cart]').forEach((button) => button.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    const selector = event.currentTarget.parentElement.querySelector('.quantity-selector');
    const quantity = Number.parseInt(selector?.querySelector('[data-quantity-value]')?.textContent || '1', 10);
    localStorage.setItem(cartKey, String(quantity));
    window.location.href = 'cart.html';
  }));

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

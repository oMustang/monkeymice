document.addEventListener('DOMContentLoaded', () => {
  const menu = document.querySelector('[data-menu]');
  const nav = document.querySelector('[data-nav]');
  const cartKey = 'monkeymice-cart';
  const hasItem = () => localStorage.getItem(cartKey) === 'marmoset';

  const updateCart = () => {
    const filled = hasItem();
    document.querySelectorAll('[data-cart-count]').forEach((count) => {
      count.textContent = filled ? '1' : '0';
      count.hidden = !filled;
    });
    const emptyState = document.querySelector('[data-cart-empty]');
    const filledState = document.querySelector('[data-cart-filled]');
    if (emptyState) emptyState.hidden = filled;
    if (filledState) filledState.hidden = !filled;
  };

  menu?.addEventListener('click', () => {
    const open = nav?.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(Boolean(open)));
  });

  document.querySelector('[data-add-cart]')?.addEventListener('click', () => {
    localStorage.setItem(cartKey, 'marmoset');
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

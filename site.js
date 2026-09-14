// Marmoset — lightweight static site interactions.
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('[data-menu]');
  const navLinks = document.querySelector('[data-nav]');
  if (menuBtn && navLinks) menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));

  document.querySelectorAll('[data-buy]').forEach((btn) => {
    btn.addEventListener('click', () => document.querySelector('#checkout-placeholder')?.showModal());
  });

  document.querySelectorAll('[data-signup]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      const email = input?.value?.trim();
      if (!email) return;
      const status = form.querySelector('[data-signup-status]');
      if (status) status.textContent = `Thanks — ${email} is queued for the Marmoset launch list.`;
      form.reset();
    });
  });
});
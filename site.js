document.addEventListener('DOMContentLoaded', () => {
  const menu = document.querySelector('[data-menu]');
  const nav = document.querySelector('[data-nav]');
  const cartKey = 'monkeymice-cart';
  const currencyKey = 'monkeymice-currency';
  const currencyRatesKey = 'monkeymice-currency-rates';
  const themeKey = 'monkeymice-theme';
  const currencies = {
    USD: { symbol: '$', flag: 'us', locale: 'en-US', rate: 1 },
    EUR: { symbol: '€', flag: 'eu', locale: 'de-DE', rate: 0.86 },
    GBP: { symbol: '£', flag: 'gb', locale: 'en-GB', rate: 0.74 },
    CAD: { symbol: 'CA$', flag: 'ca', locale: 'en-CA', rate: 1.37 },
    AUD: { symbol: 'A$', flag: 'au', locale: 'en-AU', rate: 1.52 },
    JPY: { symbol: '¥', flag: 'jp', locale: 'ja-JP', rate: 147 }
  };
  const flagSvgs = {
    us: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#fff"/><g stroke="#b22234" stroke-width="3"><path d="M0 2h32M0 7h32M0 12h32M0 17h32M0 22h32M0 27h32M0 32h32"/></g><rect width="15" height="17" fill="#3c3b6e"/><g fill="#fff"><circle cx="3" cy="3" r="1"/><circle cx="8" cy="3" r="1"/><circle cx="13" cy="3" r="1"/><circle cx="5.5" cy="7" r="1"/><circle cx="10.5" cy="7" r="1"/><circle cx="3" cy="11" r="1"/><circle cx="8" cy="11" r="1"/><circle cx="13" cy="11" r="1"/><circle cx="5.5" cy="15" r="1"/><circle cx="10.5" cy="15" r="1"/></g></svg>`,
    eu: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#039"/><g fill="#fc0"><circle cx="16" cy="5.5" r="1.3"/><circle cx="21.3" cy="7" r="1.3"/><circle cx="25" cy="10.7" r="1.3"/><circle cx="26.5" cy="16" r="1.3"/><circle cx="25" cy="21.3" r="1.3"/><circle cx="21.3" cy="25" r="1.3"/><circle cx="16" cy="26.5" r="1.3"/><circle cx="10.7" cy="25" r="1.3"/><circle cx="7" cy="21.3" r="1.3"/><circle cx="5.5" cy="16" r="1.3"/><circle cx="7" cy="10.7" r="1.3"/><circle cx="10.7" cy="7" r="1.3"/></g></svg>`,
    gb: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#012169"/><path stroke="#fff" stroke-width="7" d="m-2-2 36 36M34-2-2 34"/><path stroke="#c8102e" stroke-width="3" d="m-2-2 36 36M34-2-2 34"/><path stroke="#fff" stroke-width="10" d="M16 0v32M0 16h32"/><path stroke="#c8102e" stroke-width="5" d="M16 0v32M0 16h32"/></svg>`,
    ca: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#fff"/><path fill="#d80621" d="M0 0h7v32H0zM25 0h7v32h-7zM16 5l2 5 3-1-1 4 3 2-4 2 1 5-4-2-4 2 1-5-4-2 3-2-1-4 3 1z"/></svg>`,
    au: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#012169"/><path stroke="#fff" stroke-width="3" d="m0 0 15 12M15 0 0 12"/><path stroke="#c8102e" stroke-width="1.4" d="m0 0 15 12M15 0 0 12"/><path stroke="#fff" stroke-width="4" d="M7.5 0v12M0 6h15"/><path stroke="#c8102e" stroke-width="2" d="M7.5 0v12M0 6h15"/><g fill="#fff"><circle cx="22" cy="9" r="1.5"/><circle cx="26" cy="16" r="1.2"/><circle cx="20" cy="20" r="1.2"/><circle cx="25" cy="25" r="1.3"/><circle cx="12" cy="23" r="1.6"/></g></svg>`,
    jp: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#fff"/><circle cx="16" cy="16" r="8" fill="#bc002d"/></svg>`
  };
  const flagDataUrl = (flag) => `assets/currency-flags/${flag}.svg?v=provided-1`;
  let selectedCurrency = currencies[localStorage.getItem(currencyKey)] ? localStorage.getItem(currencyKey) : 'USD';
  const getCartQuantity = () => Math.min(99, Math.max(0, Number.parseInt(localStorage.getItem(cartKey) || '0', 10) || 0));
  const formatMoney = (usdAmount, compact = false) => {
    const currency = currencies[selectedCurrency];
    const amount = usdAmount * currency.rate;
    return new Intl.NumberFormat(currency.locale, {
      style: 'currency',
      currency: selectedCurrency,
      minimumFractionDigits: selectedCurrency === 'JPY' || compact ? 0 : 2,
      maximumFractionDigits: selectedCurrency === 'JPY' || compact ? 0 : 2
    }).format(amount);
  };
  const formatPrice = (quantity) => formatMoney(99 * quantity);

  const applyCurrency = () => {
    document.querySelectorAll('[data-price-usd]').forEach((price) => {
      price.textContent = formatMoney(Number(price.dataset.priceUsd), price.dataset.priceCompact === 'true');
    });
    const subtotal = document.querySelector('[data-subtotal]');
    if (subtotal) subtotal.textContent = formatPrice(getCartQuantity() || 1);
    const trigger = document.querySelector('[data-currency-trigger]');
    if (trigger) {
      const currency = currencies[selectedCurrency];
      trigger.querySelector('[data-currency-flag]').src = flagDataUrl(currency.flag);
      trigger.querySelector('[data-currency-label]').textContent = `${selectedCurrency} | ${currency.symbol}`;
    }
    document.querySelectorAll('[data-currency-option]').forEach((option) => {
      option.classList.toggle('active', option.dataset.currencyOption === selectedCurrency);
      option.setAttribute('aria-selected', String(option.dataset.currencyOption === selectedCurrency));
    });
  };

  const setupCurrencySelector = () => {
    const actions = document.querySelector('.nav-actions');
    if (!actions) return;
    const selector = document.createElement('div');
    selector.className = 'currency-selector';
    selector.innerHTML = `
      <button class="currency-trigger" type="button" data-currency-trigger aria-label="Choose display currency" aria-haspopup="listbox" aria-expanded="false">
        <img class="currency-flag" data-currency-flag src="${flagDataUrl('us')}" alt="">
        <span data-currency-label></span>
        <svg viewBox="0 0 12 8" aria-hidden="true"><path d="m1 1 5 5 5-5"/></svg>
      </button>
      <div class="currency-menu" role="listbox" aria-label="Display currency" hidden>
        ${Object.entries(currencies).map(([code, currency]) => `
          <button type="button" role="option" data-currency-option="${code}">
            <img class="currency-flag" src="${flagDataUrl(currency.flag)}" alt="">
            <span>${code}</span><small>${currency.symbol}</small>
          </button>`).join('')}
        <p>Final total is confirmed at checkout.</p>
      </div>`;
    actions.prepend(selector);
    const trigger = selector.querySelector('[data-currency-trigger]');
    const menu = selector.querySelector('.currency-menu');
    const close = () => {
      menu.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
    };
    trigger.addEventListener('click', () => {
      const willOpen = menu.hidden;
      menu.hidden = !willOpen;
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
    selector.querySelectorAll('[data-currency-option]').forEach((option) => {
      option.addEventListener('click', () => {
        selectedCurrency = option.dataset.currencyOption;
        localStorage.setItem(currencyKey, selectedCurrency);
        applyCurrency();
        close();
      });
    });
    document.addEventListener('click', (event) => {
      if (!selector.contains(event.target)) close();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') close();
    });
    applyCurrency();
  };

  const refreshCurrencyRates = async () => {
    try {
      const cached = JSON.parse(localStorage.getItem(currencyRatesKey) || 'null');
      const twelveHours = 12 * 60 * 60 * 1000;
      if (cached?.rates && Date.now() - cached.savedAt < twelveHours) {
        Object.entries(cached.rates).forEach(([code, rate]) => {
          if (currencies[code] && Number.isFinite(rate)) currencies[code].rate = rate;
        });
        applyCurrency();
        return;
      }
      const response = await fetch('https://api.frankfurter.app/latest?from=USD&to=EUR,GBP,CAD,AUD,JPY');
      if (!response.ok) throw new Error('Currency service unavailable');
      const data = await response.json();
      Object.entries(data.rates || {}).forEach(([code, rate]) => {
        if (currencies[code] && Number.isFinite(rate)) currencies[code].rate = rate;
      });
      localStorage.setItem(currencyRatesKey, JSON.stringify({ savedAt: Date.now(), rates: data.rates }));
      applyCurrency();
    } catch (_) {
      applyCurrency();
    }
  };

  const setupThemeToggle = () => {
    const actions = document.querySelector('.nav-actions');
    if (!actions) return;
    const toggle = document.createElement('button');
    toggle.className = 'theme-toggle icon-link';
    toggle.type = 'button';
    toggle.innerHTML = `
      <svg class="theme-sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="3.5"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/>
      </svg>
      <svg class="theme-moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 15.2A8.4 8.4 0 0 1 8.8 4a8.5 8.5 0 1 0 11.2 11.2Z"/>
      </svg>`;
    const applyTheme = (theme) => {
      document.documentElement.dataset.theme = theme;
      localStorage.setItem(themeKey, theme);
      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      toggle.setAttribute('aria-label', `Switch to ${nextTheme} mode`);
      toggle.title = `Switch to ${nextTheme} mode`;
    };
    const selectedTheme = localStorage.getItem(themeKey) === 'dark' ? 'dark' : 'light';
    applyTheme(selectedTheme);
    const currencySelector = actions.querySelector('.currency-selector');
    if (currencySelector) currencySelector.insertAdjacentElement('afterend', toggle);
    else actions.prepend(toggle);
    toggle.addEventListener('click', () => {
      applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    });
  };

  setupCurrencySelector();
  setupThemeToggle();
  refreshCurrencyRates();

  const productLink = nav?.querySelector('[data-products-trigger]');
  if (productLink) {
    const productMenu = document.createElement('div');
    productMenu.className = 'nav-product-menu';
    productLink.setAttribute('aria-haspopup', 'true');
    productLink.setAttribute('aria-expanded', 'false');
    productLink.setAttribute('aria-controls', 'product-menu');
    productLink.parentNode.insertBefore(productMenu, productLink);
    productMenu.appendChild(productLink);
    productMenu.insertAdjacentHTML('beforeend', `
      <div class="product-mega-dropdown" id="product-menu">
        <div class="product-mega-grid" aria-label="Products">
          <article class="mega-product-card">
            <a class="mega-card-link" href="marmoset.html" aria-label="View Marmoset mouse"></a>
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

    const closeProductMenu = () => {
      productMenu.classList.remove('open');
      productLink.setAttribute('aria-expanded', 'false');
    };

    productLink.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const open = productMenu.classList.toggle('open');
      productLink.setAttribute('aria-expanded', String(open));
    });

    productMenu.querySelector('.product-mega-dropdown')?.addEventListener('click', (event) => {
      event.stopPropagation();
    });

    document.addEventListener('click', closeProductMenu);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && productMenu.classList.contains('open')) {
        closeProductMenu();
        productLink.focus();
      }
    });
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
    applyCurrency();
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

  let imageLightbox;
  const openImageLightbox = ({ src, alt = '', number = '' }) => {
    if (!imageLightbox) {
      imageLightbox = document.createElement('dialog');
      imageLightbox.className = 'image-lightbox';
      imageLightbox.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close enlarged image">×</button><div class="lightbox-stage"></div>';
      document.body.appendChild(imageLightbox);
      imageLightbox.querySelector('.lightbox-close').addEventListener('click', () => imageLightbox.close());
      imageLightbox.addEventListener('click', (event) => {
        if (event.target === imageLightbox) imageLightbox.close();
      });
    }
    const stage = imageLightbox.querySelector('.lightbox-stage');
    stage.replaceChildren();
    if (src) {
      const image = document.createElement('img');
      image.src = src;
      image.alt = alt;
      stage.appendChild(image);
    } else {
      const placeholder = document.createElement('div');
      placeholder.className = 'lightbox-placeholder';
      if (number) {
        const label = document.createElement('span');
        label.textContent = number;
        placeholder.appendChild(label);
      }
      stage.appendChild(placeholder);
    }
    imageLightbox.showModal();
  };

  document.querySelector('[data-product-zoom]')?.addEventListener('click', () => {
    if (!productMainImage) return;
    openImageLightbox({ src: productMainImage.currentSrc || productMainImage.src, alt: productMainImage.alt });
  });

  const gallerySlider = document.querySelector('[data-gallery-slider]');
  if (gallerySlider) {
    const track = gallerySlider.querySelector('.gallery-track');
    const slides = Array.from(gallerySlider.querySelectorAll('.gallery-slide'));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activeSlide = 0;
    let galleryTimer;
    let galleryStopped = false;

    const showSlide = (index) => {
      activeSlide = (index + slides.length) % slides.length;
      track.style.transform = `translate3d(-${activeSlide * 100}%,0,0)`;
      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === activeSlide;
        slide.classList.toggle('active', active);
        slide.tabIndex = active ? 0 : -1;
        slide.setAttribute('aria-hidden', String(!active));
      });
    };
    const stopGallery = () => window.clearInterval(galleryTimer);
    const startGallery = () => {
      stopGallery();
      if (!reduceMotion && !galleryStopped) galleryTimer = window.setInterval(() => showSlide(activeSlide + 1), 4500);
    };

    slides.forEach((slide, index) => {
      slide.addEventListener('click', () => {
        galleryStopped = true;
        stopGallery();
        const image = slide.querySelector('img');
        openImageLightbox({
          src: image?.currentSrc || image?.src,
          alt: image?.alt || `Gallery photo ${index + 1}`,
          number: `${index + 1} / ${slides.length}`
        });
      });
    });
    gallerySlider.addEventListener('mouseenter', stopGallery);
    gallerySlider.addEventListener('mouseleave', startGallery);
    gallerySlider.addEventListener('focusin', stopGallery);
    gallerySlider.addEventListener('focusout', () => {
      window.setTimeout(() => {
        if (!gallerySlider.contains(document.activeElement)) startGallery();
      }, 0);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopGallery();
      else startGallery();
    });
    showSlide(0);
    startGallery();
  }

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

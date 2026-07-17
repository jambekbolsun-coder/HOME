(() => {
  'use strict';

  const PHONE = '996508148962';
  const DISPLAY_PHONE = '+996 508 148 962';
  const INSTAGRAM = 'https://www.instagram.com/bekbolsun.pro?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==';
  const KEYS = { cart: 'bekbolsun_cart_v2', favorites: 'bekbolsun_favorites_v2' };
  const FREE_DELIVERY = 10000;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const money = value => `${new Intl.NumberFormat('ru-RU').format(value)} сом`;
  const escapeHTML = value => String(value ?? '').replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
  const safeJSON = (value, fallback) => { try { return JSON.parse(value) ?? fallback; } catch { return fallback; } };
  const categoryById = id => window.CATEGORIES.find(category => category.id === id);
  const productById = id => window.PRODUCTS.find(product => product.id === id);
  const reviewProduct = review => productById(review.product);
  const cssEscape = value => window.CSS?.escape ? CSS.escape(value) : String(value).replace(/[^a-zA-Z0-9_-]/g, '\\$&');

  const ROOMS = [
    { id:'living', name:'Гостиная', image:'assets/images/room-living.webp', query:'гостиная', text:'Диваны, кресла, ТВ-тумбы и столики для уютной зоны отдыха.' },
    { id:'bedroom', name:'Спальня', image:'assets/images/room-bedroom.webp', query:'спальня', text:'Кровати, матрасы, тумбы и системы хранения для спокойного сна.' },
    { id:'dining', name:'Столовая', image:'assets/images/room-dining.webp', query:'обеденный', text:'Столы и стулья для семейных ужинов и приёма гостей.' },
    { id:'workspace', name:'Рабочее место', image:'assets/images/room-workspace.webp', query:'офис', text:'Эргономичные решения для продуктивной работы дома и в офисе.' },
    { id:'kitchen', name:'Кухня', image:'assets/images/room-kitchen.webp', query:'кухня', text:'Модульные кухни и компактная мебель для обеденной зоны.' },
    { id:'kids', name:'Детская', image:'assets/images/room-kids.webp', query:'детская', text:'Безопасная мебель, которая подходит детям разного возраста.' }
  ];

  function getCart() { return safeJSON(localStorage.getItem(KEYS.cart), []); }
  function saveCart(cart) { localStorage.setItem(KEYS.cart, JSON.stringify(cart)); updateCounters(true); }
  function getFavorites() { return safeJSON(localStorage.getItem(KEYS.favorites), []); }
  function saveFavorites(favorites) { localStorage.setItem(KEYS.favorites, JSON.stringify(favorites)); updateCounters(true); }

  function icon(name, size = 21) {
    const paths = {
      search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
      heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5 1.1-1.1a5.5 5.5 0 0 0 0-7.8Z"/>',
      cart:'<circle cx="9" cy="20" r="1"/><circle cx="19" cy="20" r="1"/><path d="M3 4h2l2.4 10.4A2 2 0 0 0 9.3 16h8.9a2 2 0 0 0 1.9-1.4L22 8H6"/>',
      phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 1.9Z"/>',
      menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', close:'<path d="m18 6-12 12M6 6l12 12"/>',
      arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>', chevron:'<path d="m9 18 6-6-6-6"/>',
      truck:'<path d="M10 17h4V5H2v12h3"/><path d="M14 9h4l4 4v4h-3M5 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm10 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z"/>',
      shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
      ruler:'<path d="M3 21 21 3l-4-2-16 16 2 4Z"/><path d="m14 6 4 4M11 9l2 2M8 12l2 2M5 15l2 2"/>',
      credit:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
      filter:'<path d="M4 5h16M7 12h10M10 19h4"/>',
      trash:'<path d="M3 6h18M8 6V4h8v2m2 0-1 15H7L6 6M10 11v6M14 11v6"/>',
      minus:'<path d="M5 12h14"/>', plus:'<path d="M12 5v14M5 12h14"/>',
      map:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
      package:'<path d="m16.5 9.4-9-5.2M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7Z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>',
      sofa:'<path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 11h18v7H3zM5 18v2M19 18v2"/>',
      bed:'<path d="M3 19v-8h18v8M3 16h18M7 11V7h5a4 4 0 0 1 4 4M3 19v2M21 19v2"/>',
      chair:'<path d="M7 4h10v8H7zM6 12h12v4H6zM8 16v5M16 16v5"/>',
      layers:'<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/>',
      table:'<path d="M4 7h16v5H4zM7 12v9M17 12v9"/>',
      cabinet:'<rect x="5" y="2" width="14" height="20" rx="1"/><path d="M12 2v20M9 12h.01M15 12h.01"/>',
      drawers:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M4 9h16M4 15h16M11 6h2M11 12h2M11 18h2"/>',
      armchair:'<path d="M6 11V7a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4M4 10a2 2 0 0 0-2 2v5h20v-5a2 2 0 0 0-2-2M6 17v3M18 17v3"/>',
      office:'<path d="M8 7V4h8v3M5 7h14v9H5zM9 16v4M15 16v4M7 20h10"/>',
      kids:'<circle cx="12" cy="8" r="4"/><path d="M5 22a7 7 0 0 1 14 0M8 3l-2-2M16 3l2-2"/>',
      nightstand:'<rect x="5" y="5" width="14" height="15" rx="1"/><path d="M5 11h14M11 8h2M9 20v2M15 20v2"/>',
      kitchen:'<path d="M4 3h16v18H4zM4 10h16M12 3v18M7 6h2M15 6h2M7 14h2M15 14h2"/>',
      shelves:'<path d="M5 3h14v18H5zM5 9h14M5 15h14M9 3v18"/>',
      check:'<path d="m5 12 4 4L19 6"/>',
      home:'<path d="m3 11 9-8 9 8v10h-6v-6H9v6H3z"/>',
      clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      sparkle:'<path d="m12 3 1.3 4.2L17.5 9l-4.2 1.7L12 15l-1.3-4.3L6.5 9l4.2-1.8L12 3ZM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
      quote:'<path d="M7 17H3v-4c0-4 2-6 5-7v3c-1.5.6-2 1.5-2 3h3v5H7Zm10 0h-4v-4c0-4 2-6 5-7v3c-1.5.6-2 1.5-2 3h3v5h-2Z"/>'
    };
    return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.package}</svg>`;
  }

  function socialIcon(type, label) {
    return `<img src="assets/images/brand/${type}.svg" alt="${label}" width="22" height="22">`;
  }

  function ratingStars(value) {
    const percent = Math.max(0, Math.min(100, value / 5 * 100));
    return `<span class="stars" style="--rating-width:${percent}%" aria-label="Оценка ${value} из 5"><span>★★★★★</span></span>`;
  }

  function toast(message, type = 'success') {
    let stack = $('.toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.className = 'toast-stack';
      stack.setAttribute('aria-live', 'polite');
      document.body.append(stack);
    }
    const element = document.createElement('div');
    element.className = `toast ${type}`;
    element.innerHTML = `<span class="toast-icon">${type === 'error' ? '!' : '✓'}</span><span>${escapeHTML(message)}</span>`;
    stack.append(element);
    setTimeout(() => {
      element.classList.add('out');
      setTimeout(() => element.remove(), 280);
    }, 2600);
  }

  function breadcrumbs(items) {
    return `<div class="container breadcrumbs"><a href="index.html">Главная</a>${items.map((item, index) => `<span>›</span>${index === items.length - 1 ? `<span>${escapeHTML(item.label)}</span>` : `<a href="${item.url}">${escapeHTML(item.label)}</a>`}`).join('')}</div>`;
  }

  function pageHero(eyebrow, title, text) {
    return `<section class="page-hero"><div class="container"><span class="eyebrow">${escapeHTML(eyebrow)}</span><h1 class="page-title">${escapeHTML(title)}</h1><p>${escapeHTML(text)}</p></div></section>`;
  }

  function emptyState(iconName, title, text, actionUrl = 'catalog.html', action = 'Перейти в каталог') {
    return `<div class="empty-state"><div class="empty-icon">${icon(iconName, 32)}</div><h2>${escapeHTML(title)}</h2><p>${escapeHTML(text)}</p><a class="btn btn-primary" href="${actionUrl}">${escapeHTML(action)}</a></div>`;
  }

  function renderShell() {
    const page = document.body.dataset.page || 'home';
    const nav = [
      ['home','index.html','Главная'],['catalog','catalog.html','Каталог'],['rooms','rooms.html','По комнатам'],['promotions','promotions.html','Акции'],
      ['reviews','reviews.html','Отзывы'],['delivery','delivery.html','Доставка'],['about','about.html','О нас'],['contacts','contacts.html','Контакты']
    ];
    const activeCatalog = ['catalog','category','product','favorites','cart'].includes(page);
    $('#site-header').innerHTML = `
      <div class="topbar"><div class="container topbar-inner"><div class="topbar-offer">${icon('truck',16)} Бесплатная доставка по Бишкеку от <strong>${money(FREE_DELIVERY)}</strong></div><div class="topbar-meta"><span>Ежедневно 09:00–20:00</span><a href="tel:+${PHONE}">${DISPLAY_PHONE}</a></div></div></div>
      <header class="header" id="header"><div class="container header-main">
        <a class="logo" href="index.html" aria-label="Bekbolsun Home — главная"><img src="assets/images/logo.svg" alt="Bekbolsun Home"></a>
        <div class="search-wrap desktop-search"><form class="search-form global-search" role="search"><input name="q" type="search" autocomplete="off" placeholder="Поиск мебели: диван, кровать, стол..." aria-label="Поиск товаров" aria-expanded="false"><button type="submit" aria-label="Найти">${icon('search')}</button></form><div class="search-suggestions" role="listbox"></div></div>
        <div class="header-actions">
          <a class="header-contact" href="https://wa.me/${PHONE}" target="_blank" rel="noopener"><span class="brand-mini whatsapp-mini">${socialIcon('whatsapp','WhatsApp')}</span><span><small>Консультация</small><b>${DISPLAY_PHONE}</b></span></a>
          <a class="icon-btn" href="favorites.html" aria-label="Избранное">${icon('heart')}<span class="badge-count fav-count">0</span></a>
          <a class="icon-btn" href="cart.html" aria-label="Корзина">${icon('cart')}<span class="badge-count cart-count">0</span></a>
          <button class="icon-btn mobile-menu-btn" aria-label="Открыть меню" aria-expanded="false">${icon('menu')}</button>
        </div>
      </div>
      <nav class="nav"><div class="container nav-inner"><a class="catalog-link ${activeCatalog ? 'active' : ''}" href="catalog.html">${icon('menu',17)} Все категории</a>${nav.filter(item => item[0] !== 'catalog').map(([id,url,label]) => `<a class="${page === id ? 'active' : ''}" href="${url}">${label}</a>`).join('')}</div></nav></header>
      <div class="mobile-panel" aria-hidden="true"><div class="search-wrap mobile-search"><form class="search-form global-search" role="search"><input name="q" type="search" autocomplete="off" placeholder="Найти мебель..." aria-label="Поиск товаров" aria-expanded="false"><button type="submit" aria-label="Найти">${icon('search')}</button></form><div class="search-suggestions" role="listbox"></div></div><div class="mobile-links">${nav.map(([id,url,label]) => `<a href="${url}">${label}</a>`).join('')}<a href="favorites.html">Избранное</a><a href="cart.html">Корзина</a><a class="mobile-social whatsapp-link" href="https://wa.me/${PHONE}" target="_blank" rel="noopener">${socialIcon('whatsapp','WhatsApp')} WhatsApp</a><a class="mobile-social instagram-link" href="${INSTAGRAM}" target="_blank" rel="noopener">${socialIcon('instagram','Instagram')} Instagram</a></div></div>
      <div class="mobile-panel-backdrop"></div>`;

    $('#site-footer').innerHTML = `<footer class="footer"><div class="container footer-grid"><div class="footer-brand"><img class="footer-logo" src="assets/images/logo.svg" alt="Bekbolsun Home"><p>Мебель для дома и бизнеса: поможем подобрать модель, размеры, цвет и комплектацию.</p><div class="social-links"><a class="social-brand instagram" href="${INSTAGRAM}" target="_blank" rel="noopener" aria-label="Instagram">${socialIcon('instagram','Instagram')}</a><a class="social-brand whatsapp" href="https://wa.me/${PHONE}" target="_blank" rel="noopener" aria-label="WhatsApp">${socialIcon('whatsapp','WhatsApp')}</a></div></div>
      <details class="footer-column" open><summary>Каталог</summary><div class="footer-links"><a href="category.html?category=sofas">Диваны</a><a href="category.html?category=beds">Кровати</a><a href="category.html?category=tables">Столы</a><a href="category.html?category=wardrobes">Шкафы</a><a href="catalog.html">Все категории</a></div></details>
      <details class="footer-column" open><summary>Покупателям</summary><div class="footer-links"><a href="promotions.html">Акции</a><a href="delivery.html">Доставка и оплата</a><a href="reviews.html">Отзывы</a><a href="faq.html">Вопросы и ответы</a><a href="custom.html">Мебель на заказ</a></div></details>
      <details class="footer-column" open><summary>Компания</summary><div class="footer-links"><a href="about.html">О нас</a><a href="rooms.html">Мебель по комнатам</a><a href="showroom.html">Шоурум</a><a href="contacts.html">Контакты</a><a href="tel:+${PHONE}">${DISPLAY_PHONE}</a></div></details></div>
      <div class="container footer-bottom"><span>© 2026 Bekbolsun Home. Демонстрационный интернет-магазин.</span><span>Цены, адрес шоурума и наличие уточняются у менеджера.</span></div></footer>`;
    updateCounters(false);
    bindHeader();
    setupResponsiveFooter();
  }

  function bindHeader() {
    const menuButton = $('.mobile-menu-btn');
    const panel = $('.mobile-panel');
    const backdrop = $('.mobile-panel-backdrop');
    const closeMenu = () => {
      panel?.classList.remove('active');
      backdrop?.classList.remove('active');
      document.body.classList.remove('menu-open');
      panel?.setAttribute('aria-hidden','true');
      menuButton?.setAttribute('aria-expanded','false');
      if (menuButton) menuButton.innerHTML = icon('menu');
    };
    menuButton?.addEventListener('click', () => {
      const open = !panel.classList.contains('active');
      closeAllSuggestions();
      panel.classList.toggle('active', open);
      backdrop.classList.toggle('active', open);
      document.body.classList.toggle('menu-open', open);
      panel.setAttribute('aria-hidden', String(!open));
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.innerHTML = icon(open ? 'close' : 'menu');
      if (open) setTimeout(() => $('.mobile-search input')?.focus(), 80);
    });
    backdrop?.addEventListener('click', closeMenu);
    $$('.mobile-links a').forEach(link => link.addEventListener('click', closeMenu));

    $$('.global-search').forEach(form => {
      const input = $('input', form);
      const suggestions = form.parentElement.querySelector('.search-suggestions');
      let timer;
      form.addEventListener('submit', event => {
        event.preventDefault();
        const query = input.value.trim();
        window.location.href = `catalog.html${query ? `?q=${encodeURIComponent(query)}` : ''}`;
      });
      input.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => renderSearchSuggestions(input, suggestions), 70);
      });
      input.addEventListener('focus', () => {
        if (input.value.trim().length >= 2) renderSearchSuggestions(input, suggestions);
      });
      input.addEventListener('keydown', event => {
        if (event.key === 'Escape') closeSuggestions(input, suggestions);
      });
      form.parentElement.addEventListener('focusout', () => {
        setTimeout(() => { if (!form.parentElement.contains(document.activeElement)) closeSuggestions(input, suggestions); }, 90);
      });
    });

    document.addEventListener('click', event => {
      if (!event.target.closest('.search-wrap')) closeAllSuggestions();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') { closeAllSuggestions(); closeMenu(); closeFilters(); }
    });
    const setOffset = () => {
      const bottom = $('#header')?.getBoundingClientRect().bottom || 112;
      document.documentElement.style.setProperty('--header-offset', `${Math.max(72,bottom)}px`);
    };
    setOffset();
    window.addEventListener('resize', setOffset, {passive:true});
    window.addEventListener('scroll', setOffset, {passive:true});
  }

  function renderSearchSuggestions(input, suggestions) {
    const query = input.value.trim();
    if (query.length < 2) { closeSuggestions(input, suggestions); return; }
    const found = searchProducts(query).slice(0, 5);
    suggestions.innerHTML = found.length ? `
      <div class="suggestion-head"><span>Быстрый поиск</span><a href="catalog.html?q=${encodeURIComponent(query)}">Все результаты</a></div>
      ${found.map(product => `<a class="suggestion" role="option" href="product.html?id=${product.id}"><img src="${product.images[0]}" alt=""><span><b>${escapeHTML(product.name)}</b><small>${escapeHTML(categoryById(product.category)?.name || '')}</small></span><strong>${money(product.price)}</strong></a>`).join('')}` : `<div class="suggestion-empty"><b>Ничего не найдено</b><span>Попробуйте написать «диван», «стол» или «кровать».</span></div>`;
    $$('.search-suggestions.active').forEach(item => { if (item !== suggestions) item.classList.remove('active'); });
    suggestions.classList.add('active');
    suggestions.closest('.search-wrap')?.classList.add('is-open');
    input.setAttribute('aria-expanded','true');
  }

  function closeSuggestions(input, suggestions) {
    suggestions?.classList.remove('active');
    suggestions?.closest('.search-wrap')?.classList.remove('is-open');
    input?.setAttribute('aria-expanded','false');
  }

  function closeAllSuggestions() {
    $$('.search-suggestions.active').forEach(suggestions => closeSuggestions($('input', suggestions.parentElement), suggestions));
  }

  function setupResponsiveFooter() {
    const query = matchMedia('(max-width: 720px)');
    const sync = () => $$('.footer-column').forEach(details => { details.open = !query.matches; });
    sync();
    query.addEventListener?.('change', sync);
  }

  function updateCounters(animate = false) {
    const cartCount = getCart().reduce((sum, item) => sum + item.qty, 0);
    const favoriteCount = getFavorites().length;
    $$('.cart-count').forEach(element => updateBadge(element, cartCount, animate));
    $$('.fav-count').forEach(element => updateBadge(element, favoriteCount, animate));
  }

  function updateBadge(element, value, animate) {
    element.textContent = value;
    element.classList.toggle('is-empty', value === 0);
    if (animate) {
      element.classList.remove('bump');
      void element.offsetWidth;
      element.classList.add('bump');
    }
  }

  function addToCart(id, quantity = 1, showToast = true) {
    const product = productById(id);
    if (!product) return;
    const cart = getCart();
    const item = cart.find(entry => entry.id === id);
    if (item) item.qty += Math.max(1, quantity); else cart.push({id, qty:Math.max(1, quantity)});
    saveCart(cart);
    if (showToast) toast(`${product.name} добавлен. В корзине ${cart.reduce((sum, entry) => sum + entry.qty, 0)} товар(а).`);
  }

  function toggleFavorite(id) {
    let favorites = getFavorites();
    const exists = favorites.includes(id);
    favorites = exists ? favorites.filter(item => item !== id) : [...favorites, id];
    saveFavorites(favorites);
    $$(`[data-favorite="${cssEscape(id)}"]`).forEach(button => button.classList.toggle('active', !exists));
    toast(exists ? 'Товар удалён из избранного.' : 'Товар сохранён в избранное.');
    if (document.body.dataset.page === 'favorites') renderFavorites();
  }

  function removeCart(id) {
    saveCart(getCart().filter(item => item.id !== id));
    renderCart();
    toast('Товар удалён из корзины.');
  }

  function changeQty(id, delta) {
    const cart = getCart();
    const item = cart.find(entry => entry.id === id);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    saveCart(cart);
    renderCart();
  }

  function searchProducts(query) {
    const normalized = String(query).toLowerCase().replace(/ё/g,'е').trim();
    const terms = normalized.split(/\s+/).filter(Boolean);
    if (!terms.length) return [...window.PRODUCTS];
    return window.PRODUCTS.filter(product => {
      const category = categoryById(product.category);
      const haystack = [product.name, category?.name, category?.description, product.short, product.description, ...(product.tags || []), ...Object.values(product.specs || {})].join(' ').toLowerCase().replace(/ё/g,'е');
      return terms.every(term => haystack.includes(term));
    });
  }

  function productCard(product) {
    const favorite = getFavorites().includes(product.id);
    const category = categoryById(product.category);
    return `<article class="product-card" data-product-card="${product.id}"><a class="product-media" href="product.html?id=${product.id}"><img src="${product.images[0]}" alt="${escapeHTML(product.name)}" loading="lazy">${product.badge ? `<span class="product-badge">${escapeHTML(product.badge)}</span>` : ''}</a><button class="icon-btn favorite-btn ${favorite ? 'active' : ''}" data-favorite="${product.id}" aria-label="Добавить ${escapeHTML(product.name)} в избранное">${icon('heart')}</button><div class="product-body"><div class="product-category">${escapeHTML(category?.name || '')}</div><a class="product-title" href="product.html?id=${product.id}">${escapeHTML(product.name)}</a><div class="rating-row">${ratingStars(product.rating)}<span>${product.rating} · ${product.reviews}</span></div><div class="price-row"><div class="price"><strong>${money(product.price)}</strong>${product.oldPrice ? `<span class="old-price">${money(product.oldPrice)}</span>` : ''}</div></div><div class="card-actions"><button class="btn btn-primary cart-btn" data-add-cart="${product.id}">${icon('cart',18)} В корзину</button><a class="btn btn-secondary" href="product.html?id=${product.id}">Подробнее</a></div></div></article>`;
  }

  function categoryCard(category) {
    const count = window.PRODUCTS.filter(product => product.category === category.id).length;
    return `<a class="category-card" href="category.html?category=${category.id}"><img src="assets/images/catalog/${category.image}-a.webp" alt="${escapeHTML(category.name)}" loading="lazy"><span class="category-shade"></span><span class="category-arrow">${icon('arrow',18)}</span><span class="category-content"><small>${count} товара</small><b>${escapeHTML(category.name)}</b></span></a>`;
  }

  function roomCard(room) {
    return `<a class="room-card" href="catalog.html?q=${encodeURIComponent(room.query)}"><img src="${room.image}" alt="${escapeHTML(room.name)}" loading="lazy"><span class="room-overlay"></span><span class="room-copy"><b>${escapeHTML(room.name)}</b><small>${escapeHTML(room.text)}</small><em>Смотреть мебель ${icon('arrow',16)}</em></span></a>`;
  }

  function reviewCard(review, compact = false) {
    const product = reviewProduct(review);
    return `<article class="review-card ${compact ? 'compact' : ''}"><div class="review-top"><div class="review-avatar">${escapeHTML(review.name.charAt(0))}</div><div><b>${escapeHTML(review.name)}</b><span>${escapeHTML(review.location)} · ${escapeHTML(review.date)}</span></div><strong>${review.rating.toFixed(1)}</strong></div><div class="review-rating">${ratingStars(review.rating)}</div><p>${escapeHTML(review.text)}</p>${product ? `<a class="review-product" href="product.html?id=${product.id}"><img src="${product.images[0]}" alt=""><span><small>Купленный товар</small><b>${escapeHTML(product.name)}</b></span></a>` : ''}</article>`;
  }

  function renderHome() {
    const average = window.REVIEWS.reduce((sum, review) => sum + review.rating, 0) / window.REVIEWS.length;
    $('#page-content').innerHTML = `<div class="promo-strip"><span>${icon('sparkle',17)} Акция недели: бесплатная доставка по Бишкеку при заказе от ${money(FREE_DELIVERY)}</span><a href="promotions.html">Смотреть акции</a></div><main>
      <section class="hero"><div class="container hero-grid"><div class="hero-copy"><span class="eyebrow light">Мебель с характером</span><h1>Комфорт и стиль для вашего дома</h1><p>Выбирайте мебель по категориям и комнатам, сохраняйте понравившиеся модели, собирайте заказ в корзине и отправляйте готовый список менеджеру в WhatsApp.</p><div class="hero-actions"><a class="btn btn-accent" href="catalog.html">Перейти в каталог ${icon('arrow',18)}</a><a class="btn btn-outline-light" href="rooms.html">Подобрать по комнате</a></div><div class="hero-metrics"><div><strong>54</strong><span>товара в каталоге</span></div><div><strong>18</strong><span>категорий мебели</span></div><div><strong>${average.toFixed(1)}</strong><span>средняя оценка</span></div></div></div><div class="hero-media"><img src="assets/images/hero-main.webp" alt="Современная гостиная с премиальной мебелью"><div class="hero-card"><span>${icon('ruler',19)}</span><div><b>Бесплатный подбор</b><small>Отправьте размеры комнаты — поможем подобрать комплект.</small></div></div></div></div></section>
      <section class="trust-section"><div class="container trust-grid"><div class="trust-item"><span>${icon('truck')}</span><div><b>Бесплатная доставка</b><small>По Бишкеку от 10 000 сом</small></div></div><div class="trust-item"><span>${icon('shield')}</span><div><b>Гарантия качества</b><small>Проверка мебели перед отправкой</small></div></div><div class="trust-item"><span>${icon('ruler')}</span><div><b>Помощь с размерами</b><small>Подбор модели под вашу комнату</small></div></div><div class="trust-item"><span>${icon('credit')}</span><div><b>Удобное оформление</b><small>Заказ через корзину и WhatsApp</small></div></div></div></section>
      <section class="section"><div class="container"><div class="section-head"><div><span class="eyebrow">Большой выбор</span><h2>Популярные категории</h2></div><a class="text-link" href="catalog.html">Все 18 категорий ${icon('arrow',17)}</a></div><div class="category-grid">${window.CATEGORIES.slice(0,12).map(categoryCard).join('')}</div></div></section>
      <section class="section section-tint"><div class="container"><div class="section-head"><div><span class="eyebrow">Для вашего интерьера</span><h2>Выберите комнату</h2></div><a class="text-link" href="rooms.html">Все комнаты ${icon('arrow',17)}</a></div><div class="room-grid">${ROOMS.map(roomCard).join('')}</div></div></section>
      <section class="section"><div class="container"><div class="section-head"><div><span class="eyebrow">Выбор покупателей</span><h2>Хиты и новинки</h2></div><a class="text-link" href="catalog.html">Открыть каталог ${icon('arrow',17)}</a></div><div class="product-grid">${window.PRODUCTS.filter(product => ['Хит','Новинка'].includes(product.badge)).slice(0,8).map(productCard).join('')}</div></div></section>
      <section class="section"><div class="container offer"><div class="offer-copy"><span class="eyebrow light">Выгодная покупка</span><h2>Соберите комплект — доставка бесплатно</h2><p>Добавляйте товары в корзину. Сайт автоматически посчитает сумму и сформирует готовое сообщение для менеджера.</p><div class="offer-pills"><span>${icon('check',16)} Без регистрации</span><span>${icon('check',16)} Удаление и изменение количества</span><span>${icon('check',16)} Заказ только из корзины</span></div><a class="btn btn-accent" href="catalog.html">Собрать заказ</a></div><div class="offer-visual"><img src="assets/images/catalog/armchairs-a.webp" alt="Кресла и мебель для гостиной" loading="lazy"><div class="offer-badge"><strong>0 сом</strong><span>доставка от 10 000 сом</span></div></div></div></section>
      <section class="section section-tint"><div class="container"><div class="section-head"><div><span class="eyebrow">Реальные впечатления</span><h2>Отзывы покупателей</h2></div><a class="text-link" href="reviews.html">Все отзывы ${icon('arrow',17)}</a></div><div class="reviews-summary"><div><strong>${average.toFixed(1)}</strong><span>${ratingStars(average)}</span><small>На основе ${window.REVIEWS.length} отзывов в шаблоне</small></div><p>Отзывы специально сделаны с разными оценками — от 3.9 до 5.0, чтобы раздел выглядел естественно и вызывал больше доверия.</p></div><div class="reviews-grid">${window.REVIEWS.slice(0,6).map(review => reviewCard(review,true)).join('')}</div></div></section>
      <section class="section"><div class="container cta-banner"><div><span class="eyebrow light">Нужна помощь?</span><h2>Пришлите фото комнаты менеджеру</h2><p>Подберём мебель по стилю, размерам и бюджету.</p></div><a class="btn btn-whatsapp" href="https://wa.me/${PHONE}" target="_blank" rel="noopener">${socialIcon('whatsapp','WhatsApp')} Написать в WhatsApp</a></div></section>
    </main>`;
  }

  function filtersMarkup() {
    return `<aside class="filters" id="filters"><div class="filters-head"><div><small>Каталог</small><h3>Фильтры</h3></div><button class="icon-btn close-filters" id="close-filters" aria-label="Закрыть фильтры">${icon('close')}</button></div><div class="filter-group"><h4>Категории</h4><div class="filter-options">${window.CATEGORIES.map(category => `<label class="filter-option"><input type="checkbox" name="category" value="${category.id}"><span>${escapeHTML(category.name)}</span><small>${window.PRODUCTS.filter(product => product.category === category.id).length}</small></label>`).join('')}</div></div><div class="filter-group"><h4>Цена, сом</h4><div class="price-inputs"><input class="field" type="number" id="price-min" placeholder="от" min="0"><input class="field" type="number" id="price-max" placeholder="до" min="0"></div></div><div class="filter-group"><label class="filter-option single"><input type="checkbox" id="only-sale"><span>Только со скидкой</span></label></div><button class="btn btn-secondary full" id="reset-filters">Сбросить фильтры</button></aside><div class="filters-backdrop" id="filters-backdrop"></div>`;
  }

  function closeFilters() {
    $('#filters')?.classList.remove('active');
    $('#filters-backdrop')?.classList.remove('active');
    document.body.classList.remove('filters-open');
  }

  function renderCatalogPage(forcedCategory = null) {
    const params = new URLSearchParams(location.search);
    const query = params.get('q') || '';
    const categoryId = forcedCategory || params.get('category');
    const category = categoryId ? categoryById(categoryId) : null;
    document.title = category ? `${category.name} — Bekbolsun Home` : query ? `Поиск «${query}» — Bekbolsun Home` : 'Каталог мебели — Bekbolsun Home';
    $('#page-content').innerHTML = `${breadcrumbs(category ? [{label:'Каталог',url:'catalog.html'},{label:category.name}] : [{label:'Каталог'}])}<main>${pageHero('Интернет-магазин', category ? category.name : query ? 'Результаты поиска' : 'Каталог мебели', category ? category.description : query ? `Товары по запросу «${query}».` : 'Используйте категории, фильтры и сортировку, чтобы быстро найти подходящую мебель.')}<section class="section-sm"><div class="container category-chips"><a class="category-chip ${!categoryId ? 'active' : ''}" href="catalog.html">Все</a>${window.CATEGORIES.map(item => `<a class="category-chip ${categoryId === item.id ? 'active' : ''}" href="category.html?category=${item.id}">${escapeHTML(item.name)}</a>`).join('')}</div></section><section class="section-sm catalog-section"><div class="container catalog-layout">${filtersMarkup()}<div class="catalog-main"><div class="catalog-toolbar"><div class="toolbar-left"><button class="btn btn-secondary mobile-filter-btn" id="open-filters">${icon('filter',18)} Фильтры</button><span class="catalog-count" id="catalog-count"></span></div><select id="sort-products" aria-label="Сортировка"><option value="popular">По популярности</option><option value="price-asc">Сначала дешевле</option><option value="price-desc">Сначала дороже</option><option value="rating">По рейтингу</option><option value="discount">По размеру скидки</option></select></div><div class="product-grid" id="catalog-products"></div></div></div></section></main>`;

    if (categoryId) {
      const checkbox = $(`input[name="category"][value="${cssEscape(categoryId)}"]`);
      if (checkbox) checkbox.checked = true;
    }
    const refresh = () => {
      const selected = $$('input[name="category"]:checked').map(input => input.value);
      const min = Number($('#price-min').value) || 0;
      const max = Number($('#price-max').value) || Infinity;
      const saleOnly = $('#only-sale').checked;
      const sort = $('#sort-products').value;
      let items = query ? searchProducts(query) : [...window.PRODUCTS];
      if (selected.length) items = items.filter(product => selected.includes(product.category));
      items = items.filter(product => product.price >= min && product.price <= max && (!saleOnly || product.oldPrice));
      if (sort === 'price-asc') items.sort((a,b) => a.price - b.price);
      else if (sort === 'price-desc') items.sort((a,b) => b.price - a.price);
      else if (sort === 'rating') items.sort((a,b) => b.rating - a.rating || b.reviews - a.reviews);
      else if (sort === 'discount') items.sort((a,b) => ((b.oldPrice-b.price)/(b.oldPrice||b.price))-((a.oldPrice-a.price)/(a.oldPrice||a.price)));
      else items.sort((a,b) => Number(b.badge === 'Хит') - Number(a.badge === 'Хит') || b.rating - a.rating);
      $('#catalog-count').textContent = `Найдено ${items.length} товаров`;
      $('#catalog-products').innerHTML = items.length ? items.map(productCard).join('') : emptyState('search','Ничего не найдено','Измените цену, категорию или поисковый запрос.');
    };
    $('#filters').addEventListener('input', event => { if (event.target.matches('input')) refresh(); });
    $('#sort-products').addEventListener('change', refresh);
    $('#reset-filters').addEventListener('click', () => {
      $$('input', $('#filters')).forEach(input => input.checked = false);
      $('#price-min').value = '';
      $('#price-max').value = '';
      refresh();
    });
    $('#open-filters')?.addEventListener('click', () => {
      $('#filters').classList.add('active');
      $('#filters-backdrop').classList.add('active');
      document.body.classList.add('filters-open');
    });
    $('#close-filters')?.addEventListener('click', closeFilters);
    $('#filters-backdrop')?.addEventListener('click', closeFilters);
    refresh();
  }

  function renderProduct() {
    const id = new URLSearchParams(location.search).get('id');
    const product = productById(id) || window.PRODUCTS[0];
    const category = categoryById(product.category);
    const favorite = getFavorites().includes(product.id);
    const productReviews = window.REVIEWS.filter(review => review.product === product.id);
    document.title = `${product.name} — Bekbolsun Home`;
    $('#page-content').innerHTML = `${breadcrumbs([{label:'Каталог',url:'catalog.html'},{label:category.name,url:`category.html?category=${category.id}`},{label:product.name}])}<main><section class="section-sm"><div class="container product-detail"><div class="gallery"><div class="thumbs">${product.images.map((image,index) => `<button class="thumb ${index === 0 ? 'active' : ''}" data-gallery-image="${image}" aria-label="Показать фото ${index+1}"><img src="${image}" alt="${escapeHTML(product.name)}, вид ${index+1}"></button>`).join('')}</div><div class="main-image"><img id="main-product-image" src="${product.images[0]}" alt="${escapeHTML(product.name)}"><span class="image-count">${icon('package',15)} 2 фотографии</span></div></div><div class="product-info"><span class="eyebrow">${escapeHTML(category.name)}</span><h1>${escapeHTML(product.name)}</h1><div class="detail-meta"><span class="stock">В наличии</span><span class="rating-row">${ratingStars(product.rating)} <span>${product.rating} · ${product.reviews} отзывов</span></span></div><div class="detail-price">${money(product.price)}${product.oldPrice ? `<span class="old-price">${money(product.oldPrice)}</span>` : ''}</div>${product.pricePerM2 ? `<div class="per-m2">Индивидуальное изготовление — ориентировочно от ${money(product.pricePerM2)} за м².</div>` : ''}<p class="product-lead">${escapeHTML(product.short)}</p><div class="color-picker"><span>Популярные цвета:</span><button style="--swatch:#d8d0c3" aria-label="Бежевый"></button><button style="--swatch:#6f716f" aria-label="Серый"></button><button style="--swatch:#173b2d" aria-label="Зелёный"></button><button style="--swatch:#8a5b3f" aria-label="Коричневый"></button></div><div class="detail-buy"><div class="qty detail-qty"><button data-detail-qty="-1" aria-label="Уменьшить">${icon('minus',16)}</button><span id="detail-qty-value">1</span><button data-detail-qty="1" aria-label="Увеличить">${icon('plus',16)}</button></div><button class="btn btn-primary detail-cart" data-add-detail="${product.id}">${icon('cart')} Добавить в корзину</button><button class="icon-btn detail-favorite ${favorite ? 'active' : ''}" data-favorite="${product.id}" aria-label="Избранное">${icon('heart')}</button></div><div class="product-note"><span>${icon('truck',19)}</span><div><b>Бесплатная доставка от ${money(FREE_DELIVERY)}</b><small>Добавьте товар в корзину — сумма и условия посчитаются автоматически.</small></div></div><div class="specs"><h3>Характеристики</h3>${Object.entries(product.specs).map(([key,value]) => `<div class="spec-row"><span>${escapeHTML(key)}</span><b>${escapeHTML(value)}</b></div>`).join('')}</div></div></div></section><section class="section product-description-section"><div class="container product-description-grid"><article><span class="eyebrow">Описание</span><h2>Продуман для ежедневного комфорта</h2><p>${escapeHTML(product.description)}</p><ul class="check-list"><li>${icon('check',17)} Можно уточнить цвет и комплектацию</li><li>${icon('check',17)} Менеджер проверит размеры перед заказом</li><li>${icon('check',17)} Заказ оформляется из корзины</li></ul></article><aside><span class="eyebrow">Отзывы о товаре</span>${productReviews.length ? productReviews.map(review => reviewCard(review,true)).join('') : `<div class="mini-empty"><b>Отзывов пока нет</b><span>Общий рейтинг модели: ${product.rating} из 5.</span></div>`}</aside></div></section><section class="section"><div class="container"><div class="section-head"><div><span class="eyebrow">Похожие модели</span><h2>В этой категории</h2></div></div><div class="product-grid">${window.PRODUCTS.filter(item => item.category === product.category && item.id !== product.id).concat(window.PRODUCTS.filter(item => item.category !== product.category)).slice(0,4).map(productCard).join('')}</div></div></section></main>`;
    $$('[data-gallery-image]').forEach(button => button.addEventListener('click', () => {
      $$('[data-gallery-image]').forEach(item => item.classList.remove('active'));
      button.classList.add('active');
      $('#main-product-image').src = button.dataset.galleryImage;
    }));
    let quantity = 1;
    $$('[data-detail-qty]').forEach(button => button.addEventListener('click', () => {
      quantity = Math.max(1, quantity + Number(button.dataset.detailQty));
      $('#detail-qty-value').textContent = quantity;
    }));
    $('[data-add-detail]')?.addEventListener('click', event => addToCart(event.currentTarget.dataset.addDetail, quantity));
  }

  function renderFavorites() {
    const items = getFavorites().map(productById).filter(Boolean);
    document.title = 'Избранное — Bekbolsun Home';
    $('#page-content').innerHTML = `${breadcrumbs([{label:'Избранное'}])}<main>${pageHero('Сохранённые модели','Избранное','Сравните понравившиеся товары, добавьте нужные в корзину и оформите один общий заказ.')}<section class="section-sm"><div class="container">${items.length ? `<div class="favorites-toolbar"><span>Сохранено ${items.length} товаров</span><div><button class="btn btn-secondary" id="clear-favorites">Очистить</button><button class="btn btn-primary" id="add-all-favorites">${icon('cart',18)} Добавить всё в корзину</button></div></div><div class="product-grid">${items.map(productCard).join('')}</div>` : emptyState('heart','Избранное пока пусто','Нажимайте на сердечко в карточке товара — выбранные модели появятся здесь.')}</div></section></main>`;
    $('#add-all-favorites')?.addEventListener('click', () => {
      items.forEach(product => addToCart(product.id,1,false));
      toast(`В корзину добавлено ${items.length} товаров.`);
    });
    $('#clear-favorites')?.addEventListener('click', () => { saveFavorites([]); renderFavorites(); });
  }

  function cartDetails() {
    return getCart().map(item => ({...item, product:productById(item.id)})).filter(item => item.product);
  }

  function renderCart() {
    const items = cartDetails();
    const total = items.reduce((sum,item) => sum + item.product.price * item.qty, 0);
    const remaining = Math.max(0, FREE_DELIVERY - total);
    const progress = Math.min(100, total / FREE_DELIVERY * 100);
    document.title = 'Корзина — Bekbolsun Home';
    $('#page-content').innerHTML = `${breadcrumbs([{label:'Корзина'}])}<main>${pageHero('Оформление заказа','Корзина','Проверьте выбранную мебель. Только из корзины можно сформировать и отправить заказ менеджеру.')}<section class="section-sm"><div class="container">${items.length ? `<div class="cart-layout"><div class="cart-items">${items.map(({product,qty}) => `<article class="cart-item"><a class="cart-image" href="product.html?id=${product.id}"><img src="${product.images[0]}" alt="${escapeHTML(product.name)}"></a><div class="cart-info"><small>${escapeHTML(categoryById(product.category).name)}</small><h3><a href="product.html?id=${product.id}">${escapeHTML(product.name)}</a></h3><span>${money(product.price)} за единицу</span><div class="qty"><button data-qty="-1" data-id="${product.id}" aria-label="Уменьшить">${icon('minus',16)}</button><span>${qty}</span><button data-qty="1" data-id="${product.id}" aria-label="Увеличить">${icon('plus',16)}</button></div></div><div class="cart-price"><strong>${money(product.price * qty)}</strong><button class="remove-link" data-remove-cart="${product.id}">${icon('trash',16)} Удалить</button></div></article>`).join('')}</div><aside class="summary-card"><h2>Ваш заказ</h2><div class="summary-row"><span>Количество товаров</span><b>${items.reduce((sum,item)=>sum+item.qty,0)}</b></div><div class="summary-row"><span>Доставка</span><b>${total >= FREE_DELIVERY ? 'Бесплатно' : 'Уточняется'}</b></div><div class="summary-row total"><span>Итого</span><strong>${money(total)}</strong></div><div class="free-delivery"><b>${remaining ? `До бесплатной доставки осталось ${money(remaining)}` : 'Бесплатная доставка доступна'}</b><div class="progress"><i style="width:${progress}%"></i></div></div><form class="checkout-form" id="checkout-form"><h3>Данные покупателя</h3><label>Имя<input class="field" name="name" required minlength="2" placeholder="Например, Айбек"></label><label>Номер телефона<input class="field" name="phone" required inputmode="tel" placeholder="+996 ___ ___ ___"></label><label>Пожелания<textarea class="field" name="comment" placeholder="Цвет, размеры, адрес и удобное время доставки"></textarea></label><button class="btn btn-whatsapp full" type="submit">${socialIcon('whatsapp','WhatsApp')} Оформить через WhatsApp</button><p>Товары, количество и итоговая сумма подставятся в сообщение автоматически.</p></form></aside></div>` : emptyState('cart','Корзина пока пустая','Добавьте мебель из каталога, чтобы оформить заказ.','catalog.html','Выбрать мебель')}</div></section></main>`;
    $('#checkout-form')?.addEventListener('submit', event => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const name = String(formData.get('name')).trim();
      const phone = String(formData.get('phone')).trim();
      const comment = String(formData.get('comment')).trim();
      if (name.length < 2 || phone.replace(/\D/g,'').length < 9) { toast('Проверьте имя и номер телефона.','error'); return; }
      const lines = items.map((item,index) => `${index+1}. ${item.product.name} — ${item.qty} шт. × ${money(item.product.price)} = ${money(item.product.price * item.qty)}`);
      const message = [`Здравствуйте! Хочу оформить заказ в Bekbolsun Home.`,`Имя: ${name}`,`Телефон: ${phone}`,'',...lines,'',`Итого: ${money(total)}`,`Доставка: ${total >= FREE_DELIVERY ? 'бесплатная по Бишкеку' : 'уточнить у менеджера'}`,comment ? `Пожелания: ${comment}` : ''].filter(Boolean).join('\n');
      window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`,'_blank','noopener');
    });
  }

  function renderPromotions() {
    document.title = 'Акции — Bekbolsun Home';
    const sale = window.PRODUCTS.filter(product => product.oldPrice).sort((a,b) => (b.oldPrice-b.price)-(a.oldPrice-a.price));
    $('#page-content').innerHTML = `${breadcrumbs([{label:'Акции'}])}<main>${pageHero('Выгодные предложения','Акции и скидки','Скидки на популярные модели и бесплатная доставка при собранном заказе от 10 000 сом.')}<section class="section-sm"><div class="container promo-grid"><article class="promo-card dark"><span class="promo-label">Постоянная акция</span><strong>0 сом</strong><h2>Бесплатная доставка по Бишкеку</h2><p>Действует для заказов от 10 000 сом.</p><a class="btn btn-accent" href="catalog.html">Собрать корзину</a></article><article class="promo-card gold"><span class="promo-label">До −17%</span><strong>SALE</strong><h2>Скидки на мебель для дома</h2><p>Кровати, матрасы, кресла, столы и другие модели.</p><a class="btn btn-primary" href="#sale-products">Смотреть товары</a></article><article class="promo-card image"><img src="assets/images/catalog/dining-sets-a.webp" alt="Обеденный комплект"><span class="promo-shade"></span><div><span class="promo-label">Комплекты</span><h2>Выгоднее покупать вместе</h2><a class="btn btn-accent" href="category.html?category=dining-sets">Обеденные комплекты</a></div></article><article class="promo-card light"><span class="promo-label">Бесплатно</span><strong>${icon('ruler',42)}</strong><h2>Помощь с подбором размеров</h2><p>Отправьте фото и размеры комнаты менеджеру.</p><a class="btn btn-whatsapp" href="https://wa.me/${PHONE}" target="_blank" rel="noopener">${socialIcon('whatsapp','WhatsApp')} Написать</a></article></div></section><section class="section" id="sale-products"><div class="container"><div class="section-head"><div><span class="eyebrow">Распродажа</span><h2>Товары со сниженной ценой</h2></div><span class="section-note">${sale.length} моделей</span></div><div class="product-grid">${sale.slice(0,12).map(productCard).join('')}</div></div></section></main>`;
  }

  function renderContacts() {
    document.title = 'Контакты — Bekbolsun Home';
    $('#page-content').innerHTML = `${breadcrumbs([{label:'Контакты'}])}<main>${pageHero('Связаться с нами','Поможем выбрать мебель','Отправьте менеджеру фото комнаты, размеры или список понравившихся товаров.')}<section class="section-sm"><div class="container contact-grid"><article class="contact-card"><span class="eyebrow">Контакты</span><h2>Bekbolsun Home</h2><p>Консультация по моделям, размерам, стоимости, наличию и доставке.</p><div class="contact-list"><a class="contact-item" href="tel:+${PHONE}"><span>${icon('phone')}</span><div><small>Телефон</small><b>${DISPLAY_PHONE}</b></div></a><a class="contact-item brand-contact whatsapp-contact" href="https://wa.me/${PHONE}" target="_blank" rel="noopener"><span>${socialIcon('whatsapp','WhatsApp')}</span><div><small>WhatsApp</small><b>Написать менеджеру</b></div></a><a class="contact-item brand-contact instagram-contact" href="${INSTAGRAM}" target="_blank" rel="noopener"><span>${socialIcon('instagram','Instagram')}</span><div><small>Instagram</small><b>@bekbolsun.pro</b></div></a><div class="contact-item"><span>${icon('map')}</span><div><small>Город</small><b>Бишкек, Кыргызстан</b></div></div><div class="contact-item"><span>${icon('clock')}</span><div><small>Время работы</small><b>Ежедневно 09:00–20:00</b></div></div></div></article><article class="contact-card consultation-card"><span class="eyebrow">Быстрый запрос</span><h2>Получить консультацию</h2><form id="consultation-form" class="contact-form"><label>Имя<input class="field" name="name" required placeholder="Ваше имя"></label><label>Что ищете?<select class="field" name="type"><option>Диван</option><option>Кровать</option><option>Матрас</option><option>Стол и стулья</option><option>Шкаф</option><option>Кухню</option><option>Другое</option></select></label><label>Комментарий<textarea class="field" name="comment" placeholder="Размеры, цвет и примерный бюджет"></textarea></label><button class="btn btn-whatsapp full" type="submit">${socialIcon('whatsapp','WhatsApp')} Отправить в WhatsApp</button></form></article></div></section><section class="section"><div class="container map-card"><div><span class="map-pin">${icon('map')}</span><h2>Шоурум в Бишкеке</h2><p>Точный адрес не указан в исходных данных. Перед визитом уточните локацию у менеджера по WhatsApp или телефону.</p><a class="btn btn-primary" href="showroom.html">Подробнее о шоуруме</a></div></div></section></main>`;
    $('#consultation-form')?.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const message = `Здравствуйте! Нужна консультация по мебели.\nИмя: ${String(data.get('name')).trim()}\nИнтересует: ${data.get('type')}\nКомментарий: ${String(data.get('comment')).trim() || 'не указан'}`;
      window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`,'_blank','noopener');
    });
  }

  function renderDelivery() {
    document.title = 'Доставка и оплата — Bekbolsun Home';
    $('#page-content').innerHTML = `${breadcrumbs([{label:'Доставка и оплата'}])}<main>${pageHero('Условия покупки','Доставка, сборка и оплата','Понятный процесс — от выбора товара до согласования доставки с менеджером.')}<section class="section-sm"><div class="container process-grid"><article><span>01</span>${icon('cart',28)}<h3>Соберите корзину</h3><p>Добавьте мебель и укажите нужное количество.</p></article><article><span>02</span>${icon('phone',28)}<h3>Отправьте заказ</h3><p>Имя, телефон, пожелания и список товаров попадут менеджеру.</p></article><article><span>03</span>${icon('truck',28)}<h3>Согласуйте доставку</h3><p>Менеджер подтвердит наличие, дату, стоимость сборки и подъёма.</p></article></div></section><section class="section"><div class="container info-grid"><article class="info-card"><span class="eyebrow">Доставка</span><h2>По Бишкеку бесплатно от 10 000 сом</h2><div class="info-rows"><div><span>Бишкек, заказ от 10 000 сом</span><b>Бесплатно</b></div><div><span>Заказ до 10 000 сом</span><b>Уточняется</b></div><div><span>Кант, Токмок, Кара-Балта</span><b>По расчёту</b></div><div><span>Регионы Кыргызстана</span><b>По расчёту</b></div><div><span>Подъём и сборка</span><b>Уточняется</b></div></div></article><article class="info-card"><span class="eyebrow">Оплата</span><h2>После подтверждения заказа</h2><div class="info-rows"><div><span>Наличные</span><b>Доступно</b></div><div><span>Безналичный перевод</span><b>Доступно</b></div><div><span>Предоплата</span><b>По согласованию</b></div><div><span>Онлайн-оплата на сайте</span><b>Не подключена</b></div></div><div class="notice">Точные условия подтверждаются менеджером после проверки наличия, цвета и комплектации.</div></article></div></section></main>`;
  }

  function renderReviews() {
    document.title = 'Отзывы покупателей — Bekbolsun Home';
    const average = window.REVIEWS.reduce((sum,review) => sum + review.rating,0) / window.REVIEWS.length;
    const distribution = [5,4,3].map(star => ({star,count:window.REVIEWS.filter(review => review.rating >= star && review.rating < star+1).length}));
    $('#page-content').innerHTML = `${breadcrumbs([{label:'Отзывы'}])}<main>${pageHero('Мнения покупателей','Отзывы о мебели','Отзывы жителей Бишкека и других городов Кыргызстана с разными оценками — от 3.9 до 5.0.')}<section class="section-sm"><div class="container rating-overview"><div class="rating-big"><strong>${average.toFixed(1)}</strong>${ratingStars(average)}<span>${window.REVIEWS.length} отзывов</span></div><div class="rating-bars">${distribution.map(item => `<div><span>${item.star} ★</span><i><b style="width:${item.count/window.REVIEWS.length*100}%"></b></i><small>${item.count}</small></div>`).join('')}</div><div class="rating-note"><b>Естественная подача</b><p>Не все отзывы имеют максимальную оценку. В шаблоне учтены замечания по срокам доставки и наличию цветов.</p></div></div></section><section class="section"><div class="container reviews-grid reviews-page-grid">${window.REVIEWS.map(review => reviewCard(review)).join('')}</div></section><section class="section"><div class="container cta-banner"><div><span class="eyebrow light">Уже покупали у нас?</span><h2>Поделитесь впечатлением</h2><p>Отправьте отзыв менеджеру — его можно будет добавить на сайт после проверки.</p></div><a class="btn btn-whatsapp" href="https://wa.me/${PHONE}?text=${encodeURIComponent('Здравствуйте! Хочу оставить отзыв о покупке в Bekbolsun Home.')}">${socialIcon('whatsapp','WhatsApp')} Оставить отзыв</a></div></section></main>`;
  }

  function renderAbout() {
    document.title = 'О компании — Bekbolsun Home';
    $('#page-content').innerHTML = `${breadcrumbs([{label:'О нас'}])}<main>${pageHero('Bekbolsun Home','Мебель, которую легко выбрать','Мы сделали каталог понятным: категории, поиск, избранное, корзина и оформление заказа через WhatsApp.')}<section class="section-sm"><div class="container story-grid"><div class="story-image"><img src="assets/images/hero-main.webp" alt="Интерьер Bekbolsun Home"></div><article><span class="eyebrow">Наш подход</span><h2>Не просто показать мебель, а помочь собрать интерьер</h2><p>Покупателю важно видеть цену, размеры, материалы и подходящие варианты. Поэтому на сайте можно сохранить несколько моделей, сравнить их и отправить менеджеру один общий заказ.</p><div class="metric-grid"><div><strong>54</strong><span>демонстрационных товара</span></div><div><strong>18</strong><span>категорий мебели</span></div><div><strong>10</strong><span>реалистичных отзывов</span></div><div><strong>100%</strong><span>адаптивный интерфейс</span></div></div></article></div></section><section class="section section-tint"><div class="container"><div class="section-head"><div><span class="eyebrow">Почему удобно</span><h2>Сильные стороны магазина</h2></div></div><div class="value-grid"><article>${icon('search',28)}<h3>Умный поиск</h3><p>Ищет по названию, категории, материалу, размеру и ключевым словам.</p></article><article>${icon('heart',28)}<h3>Избранное</h3><p>Сохраняет понравившиеся модели даже после обновления страницы.</p></article><article>${icon('cart',28)}<h3>Корзина</h3><p>Считает количество, сумму и прогресс до бесплатной доставки.</p></article><article>${icon('phone',28)}<h3>Заказ через WhatsApp</h3><p>Автоматически формирует сообщение с выбранными товарами.</p></article></div></div></section><section class="section"><div class="container process-wide"><div><span>1</span><h3>Выберите</h3><p>Используйте каталог, комнаты и поиск.</p></div><div><span>2</span><h3>Сохраните</h3><p>Добавьте варианты в избранное или корзину.</p></div><div><span>3</span><h3>Уточните</h3><p>Укажите имя, телефон, размеры и цвет.</p></div><div><span>4</span><h3>Закажите</h3><p>Отправьте готовый список менеджеру.</p></div></div></section></main>`;
  }

  function renderRooms() {
    document.title = 'Мебель по комнатам — Bekbolsun Home';
    $('#page-content').innerHTML = `${breadcrumbs([{label:'По комнатам'}])}<main>${pageHero('Готовые направления','Мебель по комнатам','Начните не с категории, а с помещения — мы покажем подходящие товары для каждой зоны дома.')}<section class="section-sm"><div class="container room-grid room-page-grid">${ROOMS.map(roomCard).join('')}</div></section><section class="section section-tint"><div class="container"><div class="section-head"><div><span class="eyebrow">Комплектный подход</span><h2>Соберите комнату в одном заказе</h2></div></div><div class="room-benefits"><article>${icon('check',23)}<div><b>Единый стиль</b><p>Сохраняйте модели и сравнивайте материалы и оттенки.</p></div></article><article>${icon('cart',23)}<div><b>Одна корзина</b><p>Сайт объединит все товары и посчитает итоговую сумму.</p></div></article><article>${icon('truck',23)}<div><b>Выгодная доставка</b><p>При сумме от 10 000 сом доставка по Бишкеку бесплатная.</p></div></article></div></div></section><section class="section"><div class="container"><div class="section-head"><div><span class="eyebrow">Популярное</span><h2>Товары для разных комнат</h2></div></div><div class="product-grid">${window.PRODUCTS.filter((_,index) => index % 6 === 0).slice(0,8).map(productCard).join('')}</div></div></section></main>`;
  }

  function renderCustom() {
    document.title = 'Мебель на заказ — Bekbolsun Home';
    $('#page-content').innerHTML = `${breadcrumbs([{label:'Мебель на заказ'}])}<main>${pageHero('Индивидуальные размеры','Мебель на заказ','Опишите, что вам нужно: тип мебели, размеры, цвет и бюджет. Сайт сформирует готовый запрос для менеджера.')}<section class="section-sm"><div class="container custom-grid"><article class="custom-info"><span class="eyebrow">Как это работает</span><h2>От идеи до расчёта</h2><div class="custom-steps"><div><span>1</span><b>Вы заполняете запрос</b><p>Указываете мебель, размеры и пожелания.</p></div><div><span>2</span><b>Менеджер уточняет детали</b><p>Материалы, фурнитуру, цвет и сроки.</p></div><div><span>3</span><b>Получаете предварительный расчёт</b><p>Финальная цена зависит от проекта и комплектации.</p></div></div><div class="custom-note">Для кухонь, шкафов и встроенной мебели в карточках указана ориентировочная цена за м².</div></article><form class="custom-form" id="custom-form"><span class="eyebrow">Быстрый расчёт</span><h2>Расскажите о проекте</h2><div class="two-fields"><label>Имя<input class="field" name="name" required placeholder="Ваше имя"></label><label>Телефон<input class="field" name="phone" required placeholder="+996 ___ ___ ___"></label></div><label>Тип мебели<select class="field" name="type"><option>Кухня</option><option>Шкаф</option><option>Кровать</option><option>Диван</option><option>Прихожая</option><option>Офисная мебель</option><option>Другое</option></select></label><div class="two-fields"><label>Размеры<input class="field" name="size" placeholder="Например, 280 × 240 см"></label><label>Примерный бюджет<input class="field" name="budget" placeholder="Например, до 100 000 сом"></label></div><label>Пожелания<textarea class="field" name="comment" placeholder="Стиль, цвет, материалы, что должно быть внутри"></textarea></label><button class="btn btn-whatsapp full" type="submit">${socialIcon('whatsapp','WhatsApp')} Отправить запрос</button></form></div></section></main>`;
    $('#custom-form')?.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const name = String(data.get('name')).trim();
      const phone = String(data.get('phone')).trim();
      if (name.length < 2 || phone.replace(/\D/g,'').length < 9) { toast('Проверьте имя и телефон.','error'); return; }
      const message = [`Здравствуйте! Нужен расчёт мебели на заказ.`,`Имя: ${name}`,`Телефон: ${phone}`,`Тип мебели: ${data.get('type')}`,`Размеры: ${data.get('size') || 'уточню позже'}`,`Бюджет: ${data.get('budget') || 'не указан'}`,`Пожелания: ${data.get('comment') || 'не указаны'}`].join('\n');
      window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`,'_blank','noopener');
    });
  }

  function renderFAQ() {
    document.title = 'Вопросы и ответы — Bekbolsun Home';
    const questions = [
      ['Как оформить заказ?','Добавьте нужные товары в корзину, укажите имя, номер телефона и пожелания. Кнопка оформления откроет WhatsApp с готовым списком товаров.'],
      ['Можно заказать товар из избранного?','Да. Откройте избранное, добавьте выбранные модели в корзину и оформите один общий заказ.'],
      ['Сохраняется ли корзина после закрытия сайта?','Да. Корзина и избранное сохраняются в браузере на вашем устройстве.'],
      ['Когда доставка бесплатная?','При сумме заказа от 10 000 сом доставка по Бишкеку бесплатная. Другие города и районы рассчитываются менеджером.'],
      ['Можно изменить цвет или размер?','Для многих моделей доступен выбор цвета, размера и комплектации. Укажите пожелания при оформлении заказа.'],
      ['Есть ли онлайн-оплата?','В текущей версии онлайн-оплата не подключена. Способ оплаты согласовывается с менеджером.'],
      ['Цены окончательные?','Это демонстрационный каталог. Перед заказом менеджер подтверждает актуальную цену и наличие.'],
      ['Можно заказать мебель по своим размерам?','Да. На странице «Мебель на заказ» можно отправить размеры, бюджет и пожелания.'],
      ['Где находится шоурум?','Из исходных данных известен только город Бишкек. Точный адрес нужно уточнить у менеджера.']
    ];
    $('#page-content').innerHTML = `${breadcrumbs([{label:'Вопросы и ответы'}])}<main>${pageHero('Полезная информация','Вопросы и ответы','Коротко о заказе, корзине, избранном, доставке, оплате и индивидуальном изготовлении.')}<section class="section-sm"><div class="container faq-layout"><div class="faq-list">${questions.map(([question,answer],index) => `<details ${index === 0 ? 'open' : ''}><summary>${escapeHTML(question)}<span>${icon('plus',18)}</span></summary><p>${escapeHTML(answer)}</p></details>`).join('')}</div><aside class="faq-aside"><span class="eyebrow light">Не нашли ответ?</span><h2>Напишите менеджеру</h2><p>Ответим по цене, наличию, размерам и доставке.</p><a class="btn btn-whatsapp full" href="https://wa.me/${PHONE}" target="_blank" rel="noopener">${socialIcon('whatsapp','WhatsApp')} WhatsApp</a><a class="btn btn-outline-light full" href="tel:+${PHONE}">${icon('phone',18)} Позвонить</a></aside></div></section></main>`;
  }

  function renderShowroom() {
    document.title = 'Шоурум — Bekbolsun Home';
    $('#page-content').innerHTML = `${breadcrumbs([{label:'Шоурум'}])}<main>${pageHero('Посмотреть мебель','Шоурум в Бишкеке','Перед визитом свяжитесь с менеджером: точный адрес и наличие моделей в исходных данных не указаны.')}<section class="section-sm"><div class="container showroom-grid"><div class="showroom-visual"><img src="assets/images/room-living.webp" alt="Интерьер мебельного шоурума"><span>Бишкек, Кыргызстан</span></div><article class="showroom-info"><span class="eyebrow">Планирование визита</span><h2>Уточните адрес и доступные модели</h2><div class="showroom-list"><div>${icon('map')}<span><small>Адрес</small><b>Уточняется у менеджера</b></span></div><div>${icon('clock')}<span><small>Время работы</small><b>Ежедневно 09:00–20:00</b></span></div><div>${icon('phone')}<span><small>Телефон</small><b>${DISPLAY_PHONE}</b></span></div></div><p>Чтобы нужная модель была доступна к просмотру, заранее отправьте её название или ссылку менеджеру.</p><a class="btn btn-whatsapp full" href="https://wa.me/${PHONE}?text=${encodeURIComponent('Здравствуйте! Хочу уточнить адрес шоурума и наличие мебели для просмотра.')}">${socialIcon('whatsapp','WhatsApp')} Уточнить адрес</a></article></div></section></main>`;
  }

  function renderNotFound() {
    document.title = 'Страница не найдена — Bekbolsun Home';
    $('#page-content').innerHTML = `<main><section class="not-found"><div class="container"><span>404</span><h1>Такой страницы нет</h1><p>Перейдите в каталог или вернитесь на главную страницу.</p><div><a class="btn btn-primary" href="catalog.html">Открыть каталог</a><a class="btn btn-secondary" href="index.html">На главную</a></div></div></section></main>`;
  }

  function bindGlobalActions() {
    document.addEventListener('click', event => {
      const add = event.target.closest('[data-add-cart]');
      if (add) { event.preventDefault(); addToCart(add.dataset.addCart); add.classList.add('added'); setTimeout(() => add.classList.remove('added'), 480); }
      const favorite = event.target.closest('[data-favorite]');
      if (favorite) { event.preventDefault(); toggleFavorite(favorite.dataset.favorite); }
      const remove = event.target.closest('[data-remove-cart]');
      if (remove) { event.preventDefault(); removeCart(remove.dataset.removeCart); }
      const qty = event.target.closest('[data-qty]');
      if (qty) { event.preventDefault(); changeQty(qty.dataset.id, Number(qty.dataset.qty)); }
    });
  }

  function init() {
    renderShell();
    bindGlobalActions();
    const page = document.body.dataset.page;
    const renderers = {
      home:renderHome,
      catalog:() => renderCatalogPage(),
      category:() => renderCatalogPage(new URLSearchParams(location.search).get('category')),
      product:renderProduct,
      favorites:renderFavorites,
      cart:renderCart,
      promotions:renderPromotions,
      contacts:renderContacts,
      delivery:renderDelivery,
      reviews:renderReviews,
      about:renderAbout,
      rooms:renderRooms,
      custom:renderCustom,
      faq:renderFAQ,
      showroom:renderShowroom,
      notfound:renderNotFound
    };
    (renderers[page] || renderHome)();
  }

  document.addEventListener('DOMContentLoaded', init);
})();

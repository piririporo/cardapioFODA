/**
 * LUIZ GUSTO v2 — Main App
 * Cart system, hero slideshow, animations, interactions
 */

'use strict';

// ═══════════════════════════════════
// STATE
// ═══════════════════════════════════
const cart = {};

// ═══════════════════════════════════
// DOM REFS
// ═══════════════════════════════════
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

// ═══════════════════════════════════
// LOADER
// ═══════════════════════════════════
function hideLoader() {
  const loader = $('loader');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('out');
    setTimeout(() => loader.remove(), 700);
  }, 1600);
}

// ═══════════════════════════════════
// CUSTOM CURSOR
// ═══════════════════════════════════
function initCursor() {
  if (window.innerWidth < 768) return;
  const cursor = $('cursor');
  const dot = $('cursor-dot');
  if (!cursor) return;

  let mx = 0, my = 0, cx = 0, cy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
  });

  (function animateCursor() {
    cx += (mx - cx) * 0.14;
    cy += (my - cy) * 0.14;
    cursor.style.transform = `translate3d(${cx}px,${cy}px,0)`;
    requestAnimationFrame(animateCursor);
  })();

  // Hover states
  document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
  document.addEventListener('mouseup', () => document.body.classList.remove('cursor-click'));
}

// ═══════════════════════════════════
// NAV — solid on scroll
// ═══════════════════════════════════
function initNav() {
  const nav = $('nav');
  if (!nav) return;
  const onScroll = () => {
    nav.classList.toggle('solid', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ═══════════════════════════════════
// FOOD FLYING TRANSITION & SCROLL (GSAP)
// ═══════════════════════════════════
const FOOD_IMAGES = [
  'https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=600&q=80', // Wagyu
  'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80', // Bisque
  'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=600&q=80', // Risotto
  'https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=600&q=80', // Vieiras
  'https://images.unsplash.com/photo-1502825751399-28baa9b81eed?w=600&q=80', // Coulant
  'https://images.unsplash.com/photo-1555244162-803834f70033?w=600&q=80'  // Camarão
];

function triggerFoodTransition(callback) {
  if (typeof gsap === 'undefined') {
    // Fallback if GSAP failed to load
    if (callback) callback();
    return;
  }

  // Create overlay if not exists
  let overlay = $('food-transition-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'food-transition-overlay';
    document.body.appendChild(overlay);
  }
  
  // Wipe flash
  const flash = document.createElement('div');
  flash.className = 'transition-flash';
  overlay.appendChild(flash);

  // Generate beautiful flying plates
  const particleCount = 7 + Math.floor(Math.random() * 5);
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement('div');
    p.className = 'food-particle';
    p.style.backgroundImage = `url('${FOOD_IMAGES[i % FOOD_IMAGES.length]}')`;
    
    // Randomize properties
    const size = 100 + Math.random() * 180; // Size 100px-280px
    const startY = -50 + Math.random() * (window.innerHeight + 100); 
    const endY = startY + (Math.random() * 400 - 200); // slight vertical drift
    
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.top = '0px'; 
    p.style.left = '0px';
    p.style.zIndex = Math.floor(Math.random() * 100);

    overlay.appendChild(p);
    particles.push({ el: p, size, startY, endY });
  }

  // Animate with GSAP
  particles.forEach(p => {
    // Initial state (off-screen right)
    gsap.set(p.el, {
      x: window.innerWidth + p.size,
      y: p.startY,
      rotation: Math.random() * 180 - 90,
      scale: 0.5,
      opacity: 0,
      filter: 'blur(2px)' // slight motion blur effect
    });

    // Fly to left
    gsap.to(p.el, {
      duration: 1.0 + Math.random() * 0.4,
      x: -p.size - 100, // off-screen left
      y: p.endY,
      rotation: `+=${Math.random() * 360 - 180}`,
      scale: 1 + Math.random() * 0.5,
      opacity: 1,
      ease: "power2.inOut",
      delay: Math.random() * 0.2, // staggered delay
      modifiers: {
        filter: function() { return 'blur(0px)'; } // snap to sharp
      }
    });
  });

  // Trigger callback (the scroll) midway through the animation
  setTimeout(() => {
    if (callback) callback();
  }, 500);

  // Cleanup after transition finishes
  setTimeout(() => {
    overlay.innerHTML = '';
  }, 1600);
}

function initSmoothScroll() {
  document.querySelectorAll('[data-scroll]').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;
      
      const offset = 80;
      
      // Close mobile menu or cart if open
      closeCart();

      // Trigger the flying food transition, then scroll behind the food
      triggerFoodTransition(() => {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - offset,
          behavior: 'instant' // Instant scroll because the flying food hides the jump
        });
      });
    });
  });
}

// ═══════════════════════════════════
// HERO SLIDESHOW
// ═══════════════════════════════════
function initHeroSlideshow() {
  const slides = $$('.hero-slide');
  const dots = $$('.slide-dot');
  if (!slides.length) return;

  let current = 0;
  let interval;

  function goTo(idx) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() { goTo(current + 1); }

  interval = setInterval(next, 5000);

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(interval);
      goTo(i);
      interval = setInterval(next, 5000);
    });
  });
}

// ═══════════════════════════════════
// CATEGORY FILTER
// ═══════════════════════════════════
function initCategoryFilter() {
  const btns = $$('.cat-btn');
  const cards = $$('.dish-card');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.cat;

      // Update active btn
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Filter cards
      cards.forEach((card, i) => {
        const matches = cat === 'all' || card.dataset.cat === cat;
        if (matches) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(24px) scale(0.97)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 40 + i * 45);
        } else {
          card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
          card.style.opacity = '0';
          card.style.transform = 'translateY(-8px) scale(0.97)';
          setTimeout(() => card.classList.add('hidden'), 260);
        }
      });
    });
  });
}

// ═══════════════════════════════════
// CART
// ═══════════════════════════════════
function openCart() {
  const drawer = $('cart-drawer');
  const overlay = $('cart-overlay');
  drawer.classList.add('open');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  const drawer = $('cart-drawer');
  const overlay = $('cart-overlay');
  drawer.classList.remove('open');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function addToCart(id, name, price) {
  if (cart[id]) {
    cart[id].qty += 1;
  } else {
    cart[id] = { name, price: parseFloat(price), qty: 1 };
  }
  renderCart();
  showToast(`<span class="t-gold">${name}</span> adicionado ao pedido`);

  // Animate count badge
  const count = $('cartCount');
  count.classList.add('show');
  count.style.transform = 'scale(1.4)';
  setTimeout(() => { count.style.transform = ''; }, 300);
}

function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) {
    delete cart[id];
  }
  renderCart();
}

function removeItem(id) {
  delete cart[id];
  renderCart();
}

function renderCart() {
  const container = $('cartItems');
  const footer = $('cartFooter');
  const count = $('cartCount');
  const total = $('cartTotal');

  const items = Object.entries(cart);
  const totalItems = items.reduce((s, [, v]) => s + v.qty, 0);
  const totalPrice = items.reduce((s, [, v]) => s + v.qty * v.price, 0);

  // Update count
  count.textContent = totalItems;
  count.classList.toggle('show', totalItems > 0);

  // Render items
  if (!items.length) {
    container.innerHTML = `<div class="cart-empty"><div class="cart-empty-icon">🍽️</div><p>Nenhum item adicionado</p></div>`;
    footer.style.display = 'none';
    return;
  }

  container.innerHTML = items.map(([id, item]) => `
    <div class="cart-line-item" data-id="${id}">
      <div class="cli-info">
        <div class="cli-name">${item.name}</div>
        <div class="cli-price">R$ ${(item.price * item.qty).toFixed(2).replace('.', ',')}</div>
      </div>
      <div class="cli-qty">
        <button class="qty-btn" onclick="changeQty('${id}', -1)">–</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${id}', 1)">+</button>
      </div>
      <button class="cli-remove" onclick="removeItem('${id}')">✕</button>
    </div>
  `).join('');

  total.textContent = `R$ ${totalPrice.toFixed(2).replace('.', ',')}`;
  footer.style.display = 'block';
}

function checkout() {
  showToast('✓ Pedido enviado à cozinha! Obrigado!');
  Object.keys(cart).forEach(k => delete cart[k]);
  renderCart();
  setTimeout(closeCart, 600);
}

window.checkout = checkout;
window.changeQty = changeQty;
window.removeItem = removeItem;

function initCart() {
  $('cartBtn').addEventListener('click', openCart);
  $('cartClose').addEventListener('click', closeCart);
  $('cart-overlay').addEventListener('click', closeCart);

  // "+" buttons on cards
  document.querySelectorAll('.add-to-cart, .dish-quick-add').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const { id, name, price } = btn.dataset;
      addToCart(id, name, price);

      // Visual feedback on the card button
      if (btn.classList.contains('add-to-cart')) {
        const label = btn.querySelector('.add-label');
        if (label) {
          const orig = label.textContent;
          label.textContent = '✓ Adicionado';
          btn.classList.add('added');
          setTimeout(() => {
            label.textContent = orig;
            btn.classList.remove('added');
          }, 1400);
        }
      }
    });
  });
}

// ═══════════════════════════════════
// TOAST
// ═══════════════════════════════════
let toastTimer;
function showToast(msg) {
  const toast = $('toast');
  if (!toast) return;
  toast.innerHTML = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ═══════════════════════════════════
// STATS COUNTER ANIMATION
// ═══════════════════════════════════
function initStats() {
  const nums = $$('.stat-num[data-target]');
  if (!nums.length) return;

  let done = false;
  const obs = new IntersectionObserver(entries => {
    if (done || !entries[0].isIntersecting) return;
    done = true;
    obs.disconnect();

    nums.forEach(el => {
      const target = +el.dataset.target;
      const suffix = el.dataset.suffix || (target > 10 ? '+' : '');
      let start = 0;
      const dur = 1600;
      const step = dur / 60;
      const inc = target / 60;
      const timer = setInterval(() => {
        start = Math.min(start + inc, target);
        el.textContent = Math.floor(start) + suffix;
        if (start >= target) {
          el.textContent = target + suffix;
          clearInterval(timer);
        }
      }, step);
    });
  }, { threshold: 0.5 });

  const band = document.querySelector('.stats-band');
  if (band) obs.observe(band);
}

// ═══════════════════════════════════
// SCROLL REVEAL
// ═══════════════════════════════════
function initReveal() {
  const els = $$('.reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  els.forEach(el => obs.observe(el));
}

// ═══════════════════════════════════
// 3D CARD TILT
// ═══════════════════════════════════
function initTilt() {
  if (window.innerWidth < 768) return;
  $$('.dish-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const rx = (y - 0.5) * -6;
      const ry = (x - 0.5) * 6;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-10px) scale(1.01)`;
      card.style.transition = 'transform 0.08s linear';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94)';
    });
  });
}

// ═══════════════════════════════════
// RESERVATION FORM
// ═══════════════════════════════════
function initForm() {
  const form = $('reservaForm');
  const success = $('formSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    form.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
    form.style.opacity = '0';
    form.style.transform = 'translateY(-16px)';
    setTimeout(() => {
      form.style.display = 'none';
      success.classList.add('show');
    }, 380);
  });
}

window.resetForm = function() {
  const form = $('reservaForm');
  const success = $('formSuccess');
  success.classList.remove('show');
  form.reset();
  setTimeout(() => {
    form.style.display = '';
    form.style.opacity = '0';
    form.style.transform = 'translateY(12px)';
    form.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      form.style.opacity = '1';
      form.style.transform = 'translateY(0)';
    }));
  }, 350);
};

// ═══════════════════════════════════
// PARALLAX on HERO
// ═══════════════════════════════════
function initParallax() {
  const heroContent = document.querySelector('.hero-content');
  if (!heroContent || window.innerWidth < 768) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    heroContent.style.transform = `translateY(${y * 0.18}px)`;
    heroContent.style.opacity = 1 - y / window.innerHeight;
  }, { passive: true });
}

// ═══════════════════════════════════
// MAGNETIC BUTTONS
// ═══════════════════════════════════
function initMagnetic() {
  if (window.innerWidth < 768) return;
  $$('.btn-primary, .btn-outline, .btn-reserva').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const mx = e.clientX - r.left - r.width / 2;
      const my = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${mx * 0.18}px, ${my * 0.22}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// ═══════════════════════════════════
// INIT ALL
// ═══════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  hideLoader();
  initCursor();
  initNav();
  initSmoothScroll();
  initHeroSlideshow();
  initCategoryFilter();
  initCart();
  initStats();
  initReveal();
  initTilt();
  initForm();
  initParallax();
  initMagnetic();
});

// Add reveal class dynamically to section blocks
document.addEventListener('DOMContentLoaded', () => {
  const autoReveal = [
    '.section-head',
    '.cat-filter',
    '.dish-card',
    '.stats-band',
    '.about-images',
    '.about-content',
    '.contact-left',
    '.contact-right',
  ];
  autoReveal.forEach(sel => {
    $$(`${sel}:not(.reveal)`).forEach((el, i) => {
      el.classList.add('reveal');
      if (i > 0 && i <= 4) el.classList.add(`reveal-d${i}`);
    });
  });
  // Re-init after adding classes
  setTimeout(initReveal, 50);
});
// ═══════════════════════════════════
// THEME AND CURSOR TOGGLES
// ═══════════════════════════════════
function initToggles() {
  const themeBtn = document.getElementById('theme-toggle');
  const cursorBtn = document.getElementById('cursor-toggle');
  
  // Elements
  const iconSun = document.querySelector('.icon-sun');
  const iconMoon = document.querySelector('.icon-moon');
  
  // 1. Load preferences
  const currentTheme = localStorage.getItem('lumiere-theme');
  if (currentTheme === 'light') {
    document.body.classList.add('light-theme');
    if (iconSun && iconMoon) {
      iconMoon.style.display = 'none';
      iconSun.style.display = 'block';
    }
  }

  const currentCursor = localStorage.getItem('lumiere-cursor');
  if (currentCursor === 'fork') {
    document.body.classList.add('fork-cursor');
  }

  // 2. Bind Theme Toggle
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      
      const isLight = document.body.classList.contains('light-theme');
      localStorage.setItem('lumiere-theme', isLight ? 'light' : 'dark');
      
      // Toggle icons
      if (iconSun && iconMoon) {
        if (isLight) {
          iconMoon.style.display = 'none';
          iconSun.style.display = 'block';
        } else {
          iconMoon.style.display = 'block';
          iconSun.style.display = 'none';
        }
      }
    });
  }

  // 3. Bind Cursor Toggle
  if (cursorBtn) {
    cursorBtn.addEventListener('click', () => {
      document.body.classList.toggle('fork-cursor');
      const isFork = document.body.classList.contains('fork-cursor');
      localStorage.setItem('lumiere-cursor', isFork ? 'fork' : 'default');
    });
  }
}

// Hook into existing flow
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(initToggles, 100);
});

// ═══════════════════════════════════
// PRICE FILTER
// ═══════════════════════════════════
function initPriceFilter() {
  const select = document.getElementById('priceSort');
  const grid = document.getElementById('dishesGrid');
  if (!select || !grid) return;

  // Store original order
  const originalCards = Array.from(grid.querySelectorAll('.dish-card'));

  select.addEventListener('change', (e) => {
    const val = e.target.value;
    const cards = Array.from(grid.querySelectorAll('.dish-card'));

    // Sortlogic
    if (val === 'default') {
      // Restore original DOM order
      originalCards.forEach(c => grid.appendChild(c));
    } else {
      cards.sort((a, b) => {
        const btnA = a.querySelector('.add-to-cart');
        const btnB = b.querySelector('.add-to-cart');
        const priceA = btnA ? parseFloat(btnA.dataset.price) : 0;
        const priceB = btnB ? parseFloat(btnB.dataset.price) : 0;
        return val === 'asc' ? priceA - priceB : priceB - priceA;
      });
      // Append in sorted order
      cards.forEach(c => grid.appendChild(c));
    }

    // Small animation
    cards.forEach(card => {
        if(!card.classList.contains('hidden')) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(15px) scale(0.98)';
            setTimeout(() => {
                card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0) scale(1)';
            }, 50);
        }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => { setTimeout(initPriceFilter, 150); });

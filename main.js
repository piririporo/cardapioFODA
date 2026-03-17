/**
 * LUIZ GUSTO — Main JavaScript
 * Swup transitions + interactive features
 */

// ════════════════════════════════════
// SWUP — Page Transitions
// ════════════════════════════════════
import Swup from 'https://cdn.jsdelivr.net/npm/swup@4/dist/Swup.esm.js';

const swup = new Swup({
  containers: ['#swup'],
  animationSelector: '[class*="transition-"]',
});

// ════════════════════════════════════
// INIT — Called on every page load
// ════════════════════════════════════
function initPage() {
  initNav();
  initScrollReveal();
  initMenuFilter();
  initParallax();
  initProgressBar();
  initCardInteractions();
  updateActiveNavLink();
}

// ════════════════════════════════════
// LOADER HIDE — fires on load or after timeout
// ════════════════════════════════════
function hideLoader() {
  const loader = document.getElementById('pageLoader');
  if (loader && !loader.classList.contains('hidden')) {
    setTimeout(() => loader.classList.add('hidden'), 200);
  }
}

// Run on initial load (multiple fallback triggers)
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(hideLoader, 1500); // guarantee hide after 1.5s
  initPage();
});
window.addEventListener('load', () => {
  setTimeout(hideLoader, 200);
});


// Run after Swup page transition
swup.hooks.on('page:view', () => {
  initPage();
  window.scrollTo({ top: 0, behavior: 'instant' });
});

// ════════════════════════════════════
// NAVIGATION
// ════════════════════════════════════
function initNav() {
  const nav = document.getElementById('mainNav');
  if (!nav) return;

  // Scroll effect
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('nav-open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });
  }
}

function updateActiveNavLink() {
  const path = window.location.pathname;
  const links = document.querySelectorAll('.nav-links a:not(.nav-cta)');
  links.forEach(link => link.classList.remove('active'));

  if (path.includes('menu.html')) {
    document.getElementById('nav-menu')?.classList.add('active');
  } else if (path.includes('about.html')) {
    document.getElementById('nav-about')?.classList.add('active');
  } else if (path.includes('contact.html')) {
    // contact is nav-cta, leave as is
  } else {
    document.getElementById('nav-home')?.classList.add('active');
  }
}

// ════════════════════════════════════
// SCROLL REVEAL
// ════════════════════════════════════
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  });

  elements.forEach(el => observer.observe(el));
}

// ════════════════════════════════════
// PARALLAX — Hero BG
// ════════════════════════════════════
function initParallax() {
  const heroBg = document.getElementById('heroBg');
  if (!heroBg) return;

  const onScroll = () => {
    const y = window.scrollY;
    heroBg.style.transform = `scale(1.05) translateY(${y * 0.25}px)`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ════════════════════════════════════
// MENU FILTER (Menu page)
// ════════════════════════════════════
function initMenuFilter() {
  const btns = document.querySelectorAll('.menu-cat-btn');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.cat;

      // Update active button
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Filter sections
      const sections = document.querySelectorAll('.menu-section');
      sections.forEach(section => {
        const sectionCat = section.dataset.category;
        if (cat === 'all' || sectionCat === cat) {
          section.style.display = '';
          section.style.opacity = '0';
          section.style.transform = 'translateY(20px)';
          requestAnimationFrame(() => requestAnimationFrame(() => {
            section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
          }));
        } else {
          section.style.opacity = '0';
          section.style.transform = 'translateY(-10px)';
          section.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          setTimeout(() => { section.style.display = 'none'; }, 300);
        }
      });
    });
  });
}

// ════════════════════════════════════
// SWUP PROGRESS BAR
// ════════════════════════════════════
function initProgressBar() {
  const bar = document.getElementById('swup-progress-bar');
  if (!bar) return;

  swup.hooks.on('animation:out:start', () => {
    bar.style.width = '0%';
    bar.style.opacity = '1';
    bar.style.transition = 'width 0.3s ease';
    setTimeout(() => { bar.style.width = '70%'; }, 50);
  });

  swup.hooks.on('animation:in:start', () => {
    bar.style.width = '100%';
    setTimeout(() => {
      bar.style.opacity = '0';
      setTimeout(() => { bar.style.width = '0%'; bar.style.opacity = '1'; }, 400);
    }, 300);
  });
}

// ════════════════════════════════════
// CARD INTERACTIONS — subtle tilt
// ════════════════════════════════════
function initCardInteractions() {
  const cards = document.querySelectorAll('.feat-card, .menu-item-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -4;
      const rotY = ((x - cx) / cx) * 4;
      card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
      card.style.transition = 'transform 0.1s ease';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.4,0,0.2,1)';
    });
  });
}

// ════════════════════════════════════
// COUNTER ANIMATION — Stats
// ════════════════════════════════════
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  counters.forEach(counter => {
    const text = counter.textContent;
    const num = parseFloat(text.replace(/[^0-9.]/g, ''));
    const suffix = text.replace(/[0-9.]/g, '');
    if (isNaN(num)) return;

    let start = 0;
    const duration = 1500;
    const stepTime = 16;
    const steps = duration / stepTime;
    const increment = num / steps;

    const timer = setInterval(() => {
      start = Math.min(start + increment, num);
      counter.textContent = (Number.isInteger(num) ? Math.floor(start) : start.toFixed(1)) + suffix;
      if (start >= num) {
        counter.textContent = text; // Restore original
        clearInterval(timer);
      }
    }, stepTime);
  });
}

// Trigger counters when stats section is visible
const statsSection = () => {
  const stats = document.querySelector('.stats');
  if (!stats) return;
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      animateCounters();
      obs.disconnect();
    }
  }, { threshold: 0.4 });
  obs.observe(stats);
};

swup.hooks.on('page:view', statsSection);
window.addEventListener('load', statsSection);

// ════════════════════════════════════
// SMOOTH CURSOR GLOW (subtle)
// ════════════════════════════════════
const cursorGlow = document.createElement('div');
cursorGlow.id = 'cursor-glow';
cursorGlow.style.cssText = `
  position: fixed;
  width: 300px; height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%);
  pointer-events: none; z-index: 0;
  transform: translate(-50%, -50%);
  transition: opacity 0.3s ease;
  mix-blend-mode: screen;
`;
document.body.appendChild(cursorGlow);

let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0;
document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

function animateGlow() {
  glowX += (mouseX - glowX) * 0.08;
  glowY += (mouseY - glowY) * 0.08;
  cursorGlow.style.left = glowX + 'px';
  cursorGlow.style.top = glowY + 'px';
  requestAnimationFrame(animateGlow);
}
animateGlow();

// --------------------------------------
// MENU INTERACTIVE LOGIC
// --------------------------------------

function initMenuInteractions() {
  // 1. Magnetic Category Buttons
  const catBtns = document.querySelectorAll('.menu-cat-btn');
  catBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Subtle magnetic pull
      btn.style.transform = `translate(px, px)`;
    });
    
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = ''; // Let CSS transition handle it
    });
  });

  // 2. Add to Cart Flying Animation & Button State
  const addBtns = document.querySelectorAll('.add-btn');
  const cartIcon = document.querySelector('.cart-btn'); // Target nav cart button

  addBtns.forEach(btn => {
    // Prevent multiple bindings
    if(btn.dataset.initialized) return;
    btn.dataset.initialized = 'true';
    
    // Wrap text in span if not already
    if(!btn.querySelector('span')) {
      const text = btn.innerText;
      btn.innerHTML = ``<span></span>``;
    }

    btn.addEventListener('click', (e) => {
      if(btn.classList.contains('added')) return; // Prevent spam

      const card = btn.closest('.menu-item-card');
      const img = card.querySelector('.menu-item-img');
      
      // Button Visual State
      const span = btn.querySelector('span');
      const originalText = span.innerText;
      
      btn.classList.add('added');
      span.innerText = 'Adicionado ?';
      
      // Reset after 2s
      setTimeout(() => {
        btn.classList.remove('added');
        span.innerText = originalText;
      }, 2000);

      // Flying Particle Animation if cart exists
      if(cartIcon && img) {
        createFlyingParticle(img, e.clientX, e.clientY, cartIcon);
      }
    });
  });
}

function createFlyingParticle(sourceImg, startX, startY, targetEl) {
  const particle = document.createElement('div');
  particle.classList.add('cart-fly-particle');
  
  // Setup element
  const size = 60;
  particle.style.width = `px`;
  particle.style.height = `px`;
  particle.style.backgroundImage = `url()`;
  particle.style.left = `px`;
  particle.style.top = `px`;
  
  document.body.appendChild(particle);

  // Target coordinates calculations
  const targetRect = targetEl.getBoundingClientRect();
  const targetX = targetRect.left + (targetRect.width / 2) - (size / 2);
  const targetY = targetRect.top + (targetRect.height / 2) - (size / 2);

  // Animate using Web Animations API for complex path
  const animation = particle.animate([
    { 
      transform: 'translate(0, 0) scale(1)',
      opacity: 1
    },
    { 
      transform: `translate(px, -80px) scale(0.8)`,
      opacity: 0.9,
      offset: 0.4 // Arc peak
    },
    { 
      transform: `translate(px, px) scale(0.2)`,
      opacity: 0
    }
  ], {
    duration: 800,
    easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
    fill: 'forwards'
  });

  animation.onfinish = () => {
    particle.remove();
    // Add a little bump to the cart icon to show it received the item
    targetEl.animate([
      { transform: 'scale(1)' },
      { transform: 'scale(1.2)' },
      { transform: 'scale(1)' }
    ], { duration: 300, easing: 'ease-out' });
  };
}

// Bind interactions into existing init flow
// Note: Hooking it after initPage runs
const originalInitPage = initPage;
window.initPage = function() {
  originalInitPage();
  initMenuInteractions();
};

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

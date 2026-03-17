
# ─── PATCH style.css ──────────────────────────────────────────────────────────

loader_css = '''
/* ══════════════════════════════════════
   LOADER — ADVANCED GSAP CINEMATIC
══════════════════════════════════════ */
#loader {
  position: fixed; inset: 0;
  background: #06050d;
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  overflow: hidden;
}

/* Geometric grid background */
.loader-grid {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(201,166,60,0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(201,166,60,0.04) 1px, transparent 1px);
  background-size: 60px 60px;
  opacity: 0;
  transform: perspective(800px) rotateX(12deg) scale(1.4);
  transform-origin: center bottom;
}

/* Particle canvas */
#loader-canvas {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  pointer-events: none;
}

/* Cinematic letterbox bars */
.loader-bar {
  position: absolute;
  left: 0; right: 0;
  background: #000;
  z-index: 2;
  height: 80px;
}
.loader-bar-top    { top: 0; transform: translateY(-100%); }
.loader-bar-bottom { bottom: 0; transform: translateY(100%); }

/* Ornamental rotating rings */
.loader-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(201,166,60,0.15);
  top: 50%; left: 50%;
  transform: translate(-50%, -50%) scale(0);
  pointer-events: none;
}
.loader-ring-1 { width: 340px; height: 340px; border-style: dashed; }
.loader-ring-2 { width: 480px; height: 480px; }
.loader-ring-3 { width: 640px; height: 640px; border-color: rgba(201,166,60,0.07); border-style: dashed; }

/* Content wrapper */
.loader-content {
  position: relative;
  z-index: 3;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
}

/* Decorative expanding lines */
.loader-deco-line {
  width: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  margin: 16px 0;
}

/* Ornamental SVG symbol */
.loader-ornament {
  width: 60px; height: 60px;
  opacity: 0;
  transform: scale(0) rotate(-45deg);
  margin-bottom: 24px;
  filter: drop-shadow(0 0 12px rgba(201,166,60,0.5));
}

/* Letter-by-letter title */
.loader-title-wrap {
  overflow: visible;
  margin-bottom: 8px;
}

.loader-letters {
  display: flex;
  gap: 0.06em;
  justify-content: center;
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(2.8rem, 8vw, 5.5rem);
  font-weight: 300;
  letter-spacing: 0.35em;
  color: var(--cream);
}

.loader-letter {
  display: inline-block;
  opacity: 0;
  transform: translateY(60px) rotateX(90deg);
  transform-origin: bottom;
  will-change: transform, opacity;
}

.loader-letter.space {
  width: 0.5em;
  transform: none;
  opacity: 1;
}

/* Tagline */
.loader-tagline {
  font-size: 0.65rem;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: var(--gold);
  opacity: 0;
  transform: translateY(10px);
  margin-top: 4px;
  margin-bottom: 28px;
}

/* Progress bar */
.loader-progress {
  width: 160px;
  height: 1px;
  background: rgba(201,166,60,0.15);
  overflow: hidden;
  opacity: 0;
}

.loader-progress-bar {
  height: 100%;
  width: 0%;
  background: linear-gradient(90deg, var(--gold), var(--gold-l));
  box-shadow: 0 0 8px var(--gold);
  transition: width 0.1s linear;
}

.loader-progress-label {
  font-size: 0.58rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--muted);
  margin-top: 10px;
  opacity: 0;
  transform: translateY(6px);
}

/* Curtain exit panels */
.loader-curtain {
  position: absolute;
  top: 0; bottom: 0;
  width: 0%;
  background: #{06050d};
  z-index: 4;
  pointer-events: none;
}
.loader-curtain-left  { left: 0; }
.loader-curtain-right { right: 0; }

/* ── active state: visible ── */
#loader.out {
  pointer-events: none;
}
'''

# Replace old loader CSS in style.css
with open('style.css', 'r', encoding='utf-8') as f:
    css = f.read()

# Find and remove old loader section
old_start = css.find('/* ══════════════════════════════════════\n   LOADER\n══════════════════════════════════════ */')
nav_marker = '/* ══════════════════════════════════════\n   NAVIGATION\n══════════════════════════════════════ */'
old_end = css.find(nav_marker)

if old_start >= 0 and old_end >= 0:
    css = css[:old_start] + loader_css + '\n' + css[old_end:]
    with open('style.css', 'w', encoding='utf-8') as f:
        f.write(css)
    print("CSS patched successfully!")
else:
    print(f"CSS section not found! old_start={old_start}, old_end={old_end}")
    # Append at end as fallback
    with open('style.css', 'a', encoding='utf-8') as f:
        f.write('\n' + loader_css)
    print("CSS appended as fallback!")


# ─── PATCH app.js ──────────────────────────────────────────────────────────────

new_loader_js = '''// ═══════════════════════════════════
// LOADER — Advanced GSAP Cinematic
// ═══════════════════════════════════
function initLoader() {
  const loaderEl = document.getElementById('loader');
  if (!loaderEl) return;

  const TITLE = 'LUIZ GUSTO';
  const lettersEl = document.getElementById('loaderLetters');

  // --- Build letter spans ---
  if (lettersEl) {
    TITLE.split('').forEach((ch, i) => {
      const span = document.createElement('span');
      span.className = 'loader-letter' + (ch === ' ' ? ' space' : '');
      span.textContent = ch === ' ' ? '\\u00A0' : ch;
      lettersEl.appendChild(span);
    });
  }

  if (typeof gsap === 'undefined') {
    // Fallback without GSAP
    setTimeout(() => {
      loaderEl.style.opacity = '0';
      setTimeout(() => loaderEl.remove(), 700);
    }, 2000);
    return;
  }

  // --- Canvas particle system ---
  const canvas = document.getElementById('loader-canvas');
  let animParticles = [], rafID;
  if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Particle {
      constructor() { this.reset(true); }
      reset(init) {
        this.x = Math.random() * canvas.width;
        this.y = init ? Math.random() * canvas.height : canvas.height + 10;
        this.r = 0.6 + Math.random() * 1.8;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = -(0.3 + Math.random() * 0.7);
        this.life = 0;
        this.maxLife = 120 + Math.random() * 180;
        this.gold = Math.random() > 0.5;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life++;
        if (this.y < -10 || this.life > this.maxLife) this.reset(false);
      }
      draw() {
        const alpha = Math.sin((this.life / this.maxLife) * Math.PI) * 0.7;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = this.gold
          ? `rgba(201,166,60,${alpha})`
          : `rgba(242,234,216,${alpha * 0.4})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < 120; i++) animParticles.push(new Particle());

    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      animParticles.forEach(p => { p.update(); p.draw(); });
      rafID = requestAnimationFrame(drawParticles);
    }
    drawParticles();
  }

  // --- Progress simulation ---
  const bar = document.getElementById('loaderProgressBar');
  const label = document.getElementById('loaderProgressLabel');
  const labels = [
    'Preparando sua experiência...',
    'Selecionando ingredientes raros...',
    'Afinando os sabores...',
    'Quase pronto...'
  ];
  let prog = 0;
  let labelIdx = 0;
  const progInterval = setInterval(() => {
    prog = Math.min(prog + (2 + Math.random() * 4), 100);
    if (bar) bar.style.width = prog + '%';
    if (label && prog > labelIdx * 33 && labelIdx < labels.length) {
      label.style.opacity = '0';
      setTimeout(() => {
        if (label) label.textContent = labels[labelIdx];
        gsap.to(label, { opacity: 1, y: 0, duration: 0.4 });
      }, 150);
      labelIdx++;
    }
    if (prog >= 100) clearInterval(progInterval);
  }, 60);

  // ─── MASTER TIMELINE ─────────────────────────────────────────────────────────
  const tl = gsap.timeline({ delay: 0.1 });

  // 1. Cinematic bars slide in
  tl.to('.loader-bar-top',    { y: '0%',  duration: 0.6, ease: 'power3.out' }, 0)
    .to('.loader-bar-bottom', { y: '0%',  duration: 0.6, ease: 'power3.out' }, 0)
    // quickly retract bars to reveal content
    .to('.loader-bar-top',    { y: '-100%', duration: 0.7, ease: 'power3.inOut' }, 0.5)
    .to('.loader-bar-bottom', { y: '100%',  duration: 0.7, ease: 'power3.inOut' }, 0.5)

    // 2. Grid fade in with perspective
    .to('.loader-grid', { opacity: 1, duration: 1.2, ease: 'power2.out' }, 0.3)

    // 3. Rings expand
    .to('.loader-ring-1', { scale: 1, opacity: 1, duration: 1.2, ease: 'expo.out' }, 0.4)
    .to('.loader-ring-2', { scale: 1, opacity: 1, duration: 1.4, ease: 'expo.out' }, 0.55)
    .to('.loader-ring-3', { scale: 1, opacity: 1, duration: 1.6, ease: 'expo.out' }, 0.7)

    // 4. Rings rotate continuously
    .to('.loader-ring-1', { rotation: 360, duration: 20, ease: 'none', repeat: -1 }, 1.2)
    .to('.loader-ring-3', { rotation: -360, duration: 35, ease: 'none', repeat: -1 }, 1.2)

    // 5. Ornament symbol
    .to('.loader-ornament', { opacity: 1, scale: 1, rotation: 0, duration: 0.9, ease: 'back.out(1.7)' }, 0.6)

    // 6. Decorative top line
    .to('.loader-deco-top', { width: '220px', duration: 0.7, ease: 'power3.out' }, 0.9)

    // 7. Letters stagger in
    .to('.loader-letter:not(.space)', {
      opacity: 1,
      y: 0,
      rotateX: 0,
      duration: 0.7,
      stagger: 0.05,
      ease: 'back.out(1.6)'
    }, 1.0)

    // 8. Tagline
    .to('.loader-tagline', { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 1.65)

    // 9. Bottom deco line
    .to('.loader-deco-bottom', { width: '220px', duration: 0.7, ease: 'power3.out' }, 1.8)

    // 10. Progress bar + label appear
    .to('.loader-progress', { opacity: 1, duration: 0.5 }, 1.9)
    .to('.loader-progress-label', { opacity: 1, y: 0, duration: 0.5 }, 2.0)

    // 11. Gold glow pulse on letters
    .to('.loader-letters', {
      filter: 'drop-shadow(0 0 18px rgba(201,166,60,0.6))',
      duration: 0.8, ease: 'power2.out'
    }, 2.2)
    .to('.loader-letters', {
      filter: 'drop-shadow(0 0 4px rgba(201,166,60,0.2))',
      duration: 0.8, ease: 'power2.in'
    }, 3.0);

  // ─── EXIT SEQUENCE (after ~3.8s) ────────────────────────────────────────────
  setTimeout(() => {
    cancelAnimationFrame(rafID);

    const exitTl = gsap.timeline({
      onComplete: () => {
        loaderEl.remove();
        document.body.style.overflow = '';
      }
    });

    // Curtains open from center
    exitTl
      .to('.loader-curtain-left',  { width: '51%', duration: 0.7, ease: 'power4.inOut' })
      .to('.loader-curtain-right', { width: '51%', duration: 0.7, ease: 'power4.inOut' }, '<')
      .to('#loader', { opacity: 0, duration: 0.3, ease: 'power2.in' }, '-=0.15');

  }, 3800);
}
'''

# Patch app.js
with open('app.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Replace the old hideLoader function
old_fn_start = js.find('// ═══════════════════════════════════\n// LOADER\n// ═══════════════════════════════════')
old_fn_end   = js.find('// ═══════════════════════════════════\n// CUSTOM CURSOR')

if old_fn_start >= 0 and old_fn_end >= 0:
    js = js[:old_fn_start] + new_loader_js + '\n' + js[old_fn_end:]
    with open('app.js', 'w', encoding='utf-8') as f:
        f.write(js)
    print("JS patched successfully!")
else:
    print(f"JS section not found! old_fn_start={old_fn_start}, old_fn_end={old_fn_end}")

# Also replace hideLoader() call in DOMContentLoaded with initLoader()
with open('app.js', 'r', encoding='utf-8') as f:
    js = f.read()

js = js.replace('  hideLoader();\n', '  initLoader();\n  document.body.style.overflow = \'hidden\';\n', 1)

with open('app.js', 'w', encoding='utf-8') as f:
    f.write(js)

print("DOMContentLoaded call updated!")
print("All patches complete!")

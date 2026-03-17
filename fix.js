const fs = require('fs');

const path = 'c:/Users/USER/Documents/teste-anti';
const files = ['index.html', 'menu.html', 'about.html', 'contact.html'];

files.forEach(f => {
  let fileP = path + '/' + f;
  if (!fs.existsSync(fileP)) return;
  let text = fs.readFileSync(fileP, 'utf8');

  // We are going to wipe out all the messy replacement characters and restore order.
  text = text.replace(/LUMIRE/g, 'LUIZ GUSTO');
  
  // LUMIÈRE
  text = text.replace(/LUMI\uFFFD\uFFFDR/g, 'LUIZ GUSTO');
  text = text.replace(/LUMI\uFFFDE/g, 'LUIZ GUSTO');
  text = text.replace(/LUMI\uFFFDRE/g, 'LUIZ GUSTO');
  text = text.replace(/LUMIÈRE/g, 'LUIZ GUSTO');
  text = text.replace(/Lumi\uFFFD\uFFFDr/g, 'Luiz Gusto');
  text = text.replace(/Lumi\uFFFDe/g, 'Luiz Gusto');
  text = text.replace(/Lumi\uFFFDe/g, 'Luiz Gusto');

  // Title tags
  text = text.replace(/Luiz Gusto \uFFFD  Haute Cuisine/g, 'LUIZ GUSTO — Haute Cuisine');
  text = text.replace(/Luiz Gusto \uFFFD  Alta gastronomia/g, 'LUIZ GUSTO — Alta gastronomia');
  text = text.replace(/Luiz Gusto — Alta gastronomia/g, 'LUIZ GUSTO — Alta gastronomia');
  
  // Emojis/Icons that got broke
  text = text.replace(/\uFFFDS"/g, '✕'); // Close cart
  text = text.replace(/\uFFFDS\uFFFD/g, '✹'); // Brand Icon
  text = text.replace(/\uFFFDS/g, '✹'); // Brand Icon alternative
  text = text.replace(/\uFFFDx\uFFFD\uFFFD️/g, '🍽️'); // Cart Empty icon
  
  // A string of bad chars for the borders, 5 or more
  text = text.replace(/\uFFFD{5,60}/gi, '══════════════════════════════════════');
  
  // Remove all unknown remaining chars
  text = text.replace(/\uFFFD/g, '');

  // Ensure toggles exist
  if (!text.includes('id="theme-toggle"')) {
    text = text.replace('</body>', `
<!-- Toggles -->
<div class="toggles-container">
  <button id="theme-toggle" class="toggle-btn" aria-label="Toggle Theme" title="Trocar Tema Escuro/Claro">
    <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
    <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none;"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
  </button>
  <button id="cursor-toggle" class="toggle-btn" aria-label="Toggle Cursor" title="Trocar Cursor para Garfo">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 2v5a5 5 0 0 0 5 5v10m5-15v5A5 5 0 0 1 12 12m-5-5h10"></path></svg>
  </button>
</div>
</body>`);
  }

  // Restore accents if we can match common ones
  text = text.replace(/Histria/g, 'História');
  text = text.replace(/Cardpio/g, 'Cardápio');
  text = text.replace(/paixo/g, 'paixão');
  text = text.replace(/ocasio/g, 'ocasião');
  text = text.replace(/decorao/g, 'decoração');
  text = text.replace(/at/g, 'até');
  text = text.replace(/experincias/g, 'experiências');
  text = text.replace(/inesquecveis/g, 'inesquecíveis');
  text = text.replace(/voc/g, 'você');
  
  text = text.replace(/LUIZ GUSTORE/g, 'LUIZ GUSTO');
  text = text.replace(/Luiz Gustore/g, 'Luiz Gusto');
  
  // Ensure the brand-icon looks good instead of the previous "S" string
  text = text.replace(/<span class="brand-icon">S<\/span>/g, '<span class="brand-icon">✹</span>');

  fs.writeFileSync(fileP, text, 'utf8');
});

const cssPath = path + '/style.css';
let css = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, 'utf8') : '';

// Wipe out bad chars in CSS headers
css = css.replace(/\uFFFD{5,60}/gi, '══════════════════════════════════════');
css = css.replace(/\uFFFD/g, '');

if (!css.includes('.toggles-container')) {
  css += `
/* ==================================
   TOGGLES & LIGHT THEME
   ================================== */
.toggles-container { position: fixed; bottom: 24px; left: 24px; display: flex; gap: 12px; z-index: 9999; }
.toggle-btn { width: 44px; height: 44px; border-radius: 50%; background: rgba(8,8,16,0.6); backdrop-filter: blur(10px); border: 1px solid var(--border); color: var(--gold); display: flex; align-items: center; justify-content: center; transition: all 0.3s var(--ease); cursor: none; }
.toggle-btn svg { width: 22px; height: 22px; }
.toggle-btn:hover { background: var(--gold-dim); border-color: var(--gold); transform: translateY(-4px) scale(1.05); box-shadow: 0 10px 20px rgba(0,0,0,0.4); }
body.light-theme { --black: #ffffff; --bg: #faf9f5; --surface: #f4f1ea; --card: #ffffff; --border: rgba(0,0,0,0.1); --border-h:rgba(201,166,60,0.5); --cream: #1a1824; --muted: #665e52; --secondary: #4a4439; --gold-glow: rgba(201,166,60,0.08); }
body.light-theme .dish-card:hover .dish-hover-overlay { background: rgba(255,255,255,0.7); }
body.light-theme .hero-shade { background: linear-gradient(125deg, rgba(250,249,245,0.78) 0%, rgba(250,249,245,0.3) 60%, rgba(250,249,245,0.65) 100%); }
body.light-theme .hero::after { background: linear-gradient(to top, var(--bg), transparent); }
body.light-theme .nav-brand .brand-icon { color: var(--gold); }
body.light-theme #nav.solid { background: rgba(250,249,245,0.9); }
body.light-theme .cart-drawer { border-left-color: rgba(0,0,0,0.1); }
body.light-theme .toggle-btn { background: rgba(255,255,255,0.6); }
body.light-theme .site-footer { border-top-color: rgba(0,0,0,0.1); }
body.light-theme .marquee-strip { border-bottom-color: rgba(0,0,0,0.1); border-top-color: rgba(0,0,0,0.1); }
body.fork-cursor #cursor-dot { width: 36px !important; height: 36px !important; border-radius: 0; background: transparent !important; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23c9a63c' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M7 2v5a5 5 0 0 0 5 5v10m5-15v5A5 5 0 0 1 12 12m-5-5h10'/%3E%3C/svg%3E") !important; transform: translate(-30%, -30%); }
`;
  fs.writeFileSync(cssPath, css, 'utf8');
}
console.log('Done fixing HTML and CSS.');

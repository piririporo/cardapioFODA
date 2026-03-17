const fs = require('fs');
const path = require('path');

const root = 'c:/Users/USER/Documents/teste-anti';
const files = ['index.html', 'menu.html', 'about.html', 'contact.html', 'app.js', 'main.js', 'style.css'];

files.forEach(f => {
  let fileP = path.join(root, f);
  if (!fs.existsSync(fileP)) return;
  let text = fs.readFileSync(fileP, 'utf8');

  // Fix the "staté" collateral damage globally!
  text = text.replace(/staté-/g, 'stat-');
  text = text.replace(/statés-/g, 'stats-');
  text = text.replace(/catéFilter/g, 'catFilter');
  text = text.replace(/Catéegory/g, 'Category');
  text = text.replace(/floaté/g, 'float');
  text = text.replace(/Notificatéion/g, 'Notification');
  text = text.replace(/datéa-scroll/g, 'data-scroll');
  text = text.replace(/patéh/g, 'path');

  // Inject Price Filter HTML into index.html
  if (f === 'index.html' && !text.includes('id="priceSort"')) {
    text = text.replace('  <!-- Cards Grid -->', `  <div class="price-filter-container">
    <select id="priceSort" class="price-sort-select" aria-label="Ordernar Preços">
      <option value="default">Ordenar Preços (Padrão)</option>
      <option value="asc">Menor Preço</option>
      <option value="desc">Maior Preço</option>
    </select>
  </div>
  
  <!-- Cards Grid -->`);
  }

  // Inject CSS
  if (f === 'style.css' && !text.includes('.price-sort-select')) {
    text += `
/* Price Filter */
.price-filter-container {
  display: flex;
  justify-content: center;
  margin-bottom: 40px;
}
.price-sort-select {
  background: var(--surface);
  color: var(--gold);
  border: 1px solid var(--border);
  padding: 10px 20px;
  border-radius: var(--r-xl);
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  letter-spacing: 0.05em;
  font-weight: 500;
  outline: none;
  cursor: pointer;
  transition: all 0.3s var(--ease);
  appearance: none;
}
.price-sort-select:hover, .price-sort-select:focus {
  border-color: var(--gold);
  box-shadow: 0 5px 15px rgba(201,166,60,0.15);
}
body.light-theme .price-sort-select {
  background: var(--card);
}
`;
  }

  // Inject JS
  if ((f === 'main.js' || f === 'app.js') && !text.includes('initPriceFilter()')) {
    text += `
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
`;
  }

  fs.writeFileSync(fileP, text, 'utf8');
});

console.log('Final fixes and Price filter deployed!');

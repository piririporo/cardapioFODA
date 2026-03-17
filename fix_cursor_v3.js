const fs = require('fs');
const path = require('path');

const root = 'c:/Users/USER/Documents/teste-anti';
const files = ['index.html', 'menu.html', 'about.html', 'contact.html'];

const oldForkBtn = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 2v5a5 5 0 0 0 5 5v10m5-15v5A5 5 0 0 1 12 12m-5-5h10"></path></svg>`;
const newCursorBtn = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="icon-cursor"><path d="M4 4l16 5.33-7.23 2-2 7.23L4 4z"></path></svg>`;

files.forEach(f => {
  let fileP = path.join(root, f);
  if (!fs.existsSync(fileP)) return;
  let text = fs.readFileSync(fileP, 'utf8');

  // Replace fork with a sleek mouse pointer
  text = text.replace(oldForkBtn, newCursorBtn);

  fs.writeFileSync(fileP, text, 'utf8');
});

console.log('Cursor toggle SVG upgraded.');

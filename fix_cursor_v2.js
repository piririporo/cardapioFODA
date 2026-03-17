const fs = require('fs');

const path = 'c:/Users/USER/Documents/teste-anti';
const files = ['index.html', 'menu.html', 'about.html', 'contact.html'];

const oldForkBtn = \<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 2v5a5 5 0 0 0 5 5v10m5-15v5A5 5 0 0 1 12 12m-5-5h10"></path></svg>\;
const newCursorBtn = \<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-cursor"><polygon points="3 3 10.42 21 14.12 14.12 21 10.42 3 3"></polygon><line x1="14.12" x2="21" y1="14.12" y2="21"></line></svg>\;

files.forEach(f => {
  let fileP = path + '/' + f;
  if (!fs.existsSync(fileP)) return;
  let text = fs.readFileSync(fileP, 'utf8');

  // Replace fork with a sleek mouse pointer (arrow)
  text = text.replace(oldForkBtn, newCursorBtn);

  fs.writeFileSync(fileP, text, 'utf8');
});

console.log('Cursor toggle SVG upgraded to beautiful arrow pointer.');

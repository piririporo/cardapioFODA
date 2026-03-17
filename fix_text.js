const fs = require('fs');

const path = 'c:/Users/USER/Documents/teste-anti';
const files = ['index.html', 'menu.html', 'about.html', 'contact.html'];

files.forEach(f => {
  let fileP = path + '/' + f;
  if (!fs.existsSync(fileP)) return;
  let text = fs.readFileSync(fileP, 'utf8');

  // Fix ALL the 'at -> até' collateral damage globally
  text = text.replace(/datéa-/g, 'data-');
  text = text.replace(/caté-/g, 'cat-');
  text = text.replace(/caté=/g, 'cat=');
  text = text.replace(/caté"/g, 'cat"');
  text = text.replace(/,caté,/g, ',cat,');
  text = text.replace(/Fatéias/g, 'Fatias');
  text = text.replace(/fatéias/g, 'fatias');
  text = text.replace(/Chocolatée/g, 'Chocolate');
  text = text.replace(/chocolatée/g, 'chocolate');
  text = text.replace(/patéo/g, 'pato');
  text = text.replace(/Patéo/g, 'Pato');
  text = text.replace(/batéatéa/g, 'batata');
  text = text.replace(/Batéatéa/g, 'Batata');
  text = text.replace(/pratéo/g, 'prato');
  text = text.replace(/Pratéo/g, 'Prato');
  text = text.replace(/contatéo/g, 'contato');
  text = text.replace(/Contatéo/g, 'Contato');
  text = text.replace(/featéured/gi, 'featured');
  text = text.replace(/natéureza/gi, 'natureza');
  text = text.replace(/atémosfera/gi, 'atmosfera');
  text = text.replace(/atétitude/gi, 'atitude');
  text = text.replace(/atérai/gi, 'atrai');
  text = text.replace(/gstatéic/gi, 'gstatic');
  text = text.replace(/LUIZ GUSTOE/gi, 'LUIZ GUSTO');
  text = text.replace(/<patéh d/gi, '<path d');

  // Fix broken Category buttons html classes
  text = text.replace(/class="cat-btn/g, 'class="cat-btn menu-cat-btn');
  // Avoid double adding
  text = text.replace(/menu-cat-btn menu-cat-btn/g, 'menu-cat-btn');

  fs.writeFileSync(fileP, text, 'utf8');
});

console.log('Fixed common typos across all files.');

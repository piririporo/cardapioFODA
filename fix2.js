const fs = require('fs');

const path = 'c:/Users/USER/Documents/teste-anti';
const files = ['index.html', 'menu.html', 'about.html', 'contact.html'];

files.forEach(f => {
  let fileP = path + '/' + f;
  if (!fs.existsSync(fileP)) return;
  let text = fs.readFileSync(fileP, 'utf8');

  // Fix datéa -> data
  text = text.replace(/datéa/g, 'data');
  // Fix patéh -> path
  text = text.replace(/patéh/g, 'path');
  // Fix gstatéic -> gstatic
  text = text.replace(/gstatéic/g, 'gstatic');
  // Fix Contatéo -> Contato
  text = text.replace(/Contatéo/g, 'Contato');
  text = text.replace(/contatéo/g, 'contato');
  text = text.replace(/pratéo/g, 'prato');
  text = text.replace(/Pratéo/g, 'Prato');
  text = text.replace(/ratéo/g, 'rato');
  text = text.replace(/matéo/g, 'mato');
  text = text.replace(/fatéo/g, 'fato');
  text = text.replace(/natéureza/g, 'natureza');
  text = text.replace(/atémosfera/g, 'atmosfera');
  text = text.replace(/atétitude/g, 'atitude');
  text = text.replace(/atérai/g, 'atrai');
  text = text.replace(/criatéo/g, 'criato');
  
  // Fix LUIZ GUSTOE -> LUIZ GUSTO
  text = text.replace(/LUIZ GUSTOE/gi, 'LUIZ GUSTO');
  
  // Fix voc -> você over-eagerness
  // let's just search for any you might have replaced and revert
  text = text.replace(/vocêa/g, 'voca');
  text = text.replace(/provocê/g, 'provoc');
  text = text.replace(/evocê/g, 'evoc');
  text = text.replace(/vocêabulary/g, 'vocabulary');

  fs.writeFileSync(fileP, text, 'utf8');
});
console.log('Fixed overzealous replacements!');

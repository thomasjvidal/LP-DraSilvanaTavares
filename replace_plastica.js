const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

html = html.replace(/Cirurgia plástica com técnica e segurança\./g, 'Estética avançada com técnica e segurança.');
html = html.replace(/cirurgia plástica de alto padrão\./g, 'estética avançada de alto padrão.');
html = html.replace(/A cirurgia plástica, para mim, vai além da estética\./g, 'A estética avançada, para mim, vai além da aparência.');
html = html.replace(/A cirurgia plástica não é apenas estética/g, 'A estética avançada não é apenas estética');
html = html.replace(/Cirurgia plástica não é excesso/g, 'Estética avançada não é excesso');
html = html.replace(/Cirurgia plástica feita com estratégia/g, 'Estética avançada feita com estratégia');
html = html.replace(/na cirurgia plástica/g, 'na estética avançada');
html = html.replace(/CRM 53800-MG RQE Nº: 25258/g, 'CRBM-MG (Insira o número)'); // Biomédica uses CRBM

fs.writeFileSync('index.html', html);
console.log('Done replacing.');
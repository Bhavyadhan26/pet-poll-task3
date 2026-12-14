const fs = require('node:fs');
const page = fs.readFileSync('index.html','utf8');
if (!page.includes('<!-- APP -->')) throw Error('Missing client script slot');
fs.mkdirSync('dist', {recursive:true});
fs.writeFileSync('dist/index.html', page.replace('<!-- APP -->', () =>
  '<script>' + fs.readFileSync('client.js','utf8') + '</script>'));
console.log('Built dist/index.html');

// Tách mỗi *.html cũ thành legacy/pages/<tên>.json {title, body, script}. Chạy: node legacy/build-pages.cjs <thư-mục-html>
const fs = require('fs'), path = require('path');
const src = process.argv[2], out = path.join(__dirname, 'pages');
for (const f of fs.readdirSync(src).filter((f) => f.endsWith('.html'))) {
  const h = fs.readFileSync(path.join(src, f), 'utf8');
  const title = /<title>([^<]*)<\/title>/.exec(h)[1];
  const body = h.slice(h.indexOf('>', h.indexOf('<body')) + 1, h.indexOf('<script src="assets/js/data.js"'));
  const script = (/<script src="assets\/js\/app\.js"><\/script>\s*(?:<script>([\s\S]*?)<\/script>)?/.exec(h) || [])[1] || '';
  fs.writeFileSync(path.join(out, f.replace('.html', '.json')), JSON.stringify({ title, body, script }, null, 1));
}

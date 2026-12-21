// Extract readable text from an Originkit page's RSC payload.
// Usage: node extract-text.js <page.html> <out.txt>
const fs = require('fs');
const html = fs.readFileSync(process.argv[2], 'utf8');
const re = /self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g;
let m, all = '';
while ((m = re.exec(html))) all += JSON.parse(m[1]);

const texts = [];
const tre = /"children":"((?:[^"\\]|\\.)*)"/g;
while ((m = tre.exec(all))) {
  try {
    const s = JSON.parse('"' + m[1] + '"');
    if (s.length > 2) texts.push(s);
  } catch (e) { /* skip */ }
}
const seen = new Set();
const out = [];
for (const t of texts) {
  if (seen.has(t)) continue;
  seen.add(t);
  out.push(t);
}
fs.writeFileSync(process.argv[3], out.join('\n\n'));
console.log('wrote', out.length, 'text blocks');

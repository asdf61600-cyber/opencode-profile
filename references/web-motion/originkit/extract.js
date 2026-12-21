// Extract embedded component source code from an Originkit component page.
// Usage: node extract.js <page.html> <out.tsx>
const fs = require('fs');
const html = fs.readFileSync(process.argv[2], 'utf8');
const re = /self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g;
let m, all = '';
while ((m = re.exec(html))) all += JSON.parse(m[1]);

const idx = all.indexOf('use client');
if (idx < 0) { console.error('no code marker found'); process.exit(1); }

// Count UTF-8 bytes of a JS string slice.
function utf8Len(s) {
  let bytes = 0;
  for (const ch of s) {
    const cp = ch.codePointAt(0);
    bytes += cp <= 0x7f ? 1 : cp <= 0x7ff ? 2 : cp <= 0xffff ? 3 : 4;
  }
  return bytes;
}
// Return the substring covering exactly `len` UTF-8 bytes from `start`.
function sliceBytes(start, len) {
  let bytes = 0, i = start;
  while (i < all.length && bytes < len) {
    const cp = all.codePointAt(i);
    bytes += cp <= 0x7f ? 1 : cp <= 0x7ff ? 2 : cp <= 0xffff ? 3 : 4;
    i += cp > 0xffff ? 2 : 1;
  }
  return all.slice(start, i);
}

// Find every flight text row `<id>:T<hexlen>,` and keep the one containing the marker.
const hre = /([0-9a-f]{1,8}):T([0-9a-f]{1,8}),/g;
let hm, found = null;
while ((hm = hre.exec(all))) {
  const start = hm.index + hm[0].length;
  const len = parseInt(hm[2], 16);
  if (start > idx) break;
  if (idx - start >= len) continue;
  const candidate = sliceBytes(start, len);
  if (candidate.includes('use client')) { found = candidate; break; }
}
if (!found) { console.error('no T row containing marker'); process.exit(2); }
const saved = found;
console.log('saved', saved.length, 'chars (', utf8Len(saved), 'bytes )');
fs.writeFileSync(process.argv[3], saved);

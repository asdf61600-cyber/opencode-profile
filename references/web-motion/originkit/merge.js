// Merge registry metadata with per-file analysis for INDEX.md authoring.
const fs = require('fs');
const path = require('path');
const reg = JSON.parse(fs.readFileSync('registry.json', 'utf8'));
const byName = new Map(reg.components.map(c => [c.name, c]));
const dir = 'components';
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.tsx'))) {
  const name = path.basename(f, '.tsx');
  const code = fs.readFileSync(path.join(dir, f), 'utf8');
  const c = byName.get(name) || {};
  const count = (re) => (code.match(re) || []).length;
  console.log(JSON.stringify({
    name,
    display: c.displayName,
    category: c.category,
    deps: c.dependencies,
    desc: (c.description || '').slice(0, 160),
    lines: code.split(/\r?\n/).length,
    raf: count(/requestAnimationFrame/g),
    pointer: count(/pointermove|pointerdown|mousemove|mousedown|onPointer|onMouse|clientX|pointerenter|pointerleave/g),
    physics: count(/velocity|damping|inertia|spring|friction/gi),
    random: count(/Math\.random\(\)/g),
  }));
}

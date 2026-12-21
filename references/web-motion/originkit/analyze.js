// Analyze extracted Originkit components for Remotion compatibility.
// Usage: node analyze.js components/*.tsx
const fs = require('fs');
const path = require('path');

const files = process.argv.slice(2);
const rows = [];
for (const f of files) {
  const code = fs.readFileSync(f, 'utf8');
  const lines = code.split(/\r?\n/).length;
  const count = (re) => (code.match(re) || []).length;
  const imports = [...code.matchAll(/import[^;]*?from\s+["']([^"']+)["']/g)].map(m => m[1]);
  const deps = imports.filter(d => !d.startsWith('.') && !['react', 'react-dom'].includes(d));
  const r = {
    name: path.basename(f, '.tsx'),
    lines,
    deps: [...new Set(deps)].join(', '),
    raf: count(/requestAnimationFrame/g),
    timeUniform: count(/\bu_time\b|timeRef|elapsed|clock\.getElapsedTime|getDelta\(\)/g),
    perfNow: count(/performance\.now\(\)/g),
    pointer: count(/pointermove|pointerdown|mousemove|mousedown|onPointer|onMouse|clientX/g),
    physics: count(/velocity|damping|inertia|spring|friction|lerp/gi),
    random: count(/Math\.random\(\)/g),
    canvas: count(/<canvas|getContext\(/g),
    three: count(/from ["']three["']|THREE\./g),
    webgl: count(/WebGLRenderingContext|WebGL2RenderingContext|gl\./g),
    shader: count(/fragmentShader|vertexShader|precision (highp|mediump)/g),
  };
  rows.push(r);
}
const hdr = ['name', 'lines', 'deps', 'raf', 'timeUniform', 'perfNow', 'pointer', 'physics', 'random', 'canvas', 'three', 'webgl', 'shader'];
console.log('| ' + hdr.join(' | ') + ' |');
console.log('|' + hdr.map(() => '---').join('|') + '|');
for (const r of rows) console.log('| ' + hdr.map(h => r[h]).join(' | ') + ' |');

// Fetch all Reactverse components (metadata + React/CSS source) from reactverse.dev
// Usage: node fetch-reactverse.mjs [outputDir]
import fs from "node:fs/promises";
import path from "node:path";

const BASE = "https://reactverse.dev";
const OUT = path.resolve(process.argv[2] ?? ".");
const CONCURRENCY = 5;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchText(url, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, {
        headers: { "user-agent": "Mozilla/5.0 (compatible; reactverse-archive)" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (e) {
      if (i === tries - 1) throw e;
      await sleep(1000 * (i + 1));
    }
  }
}

function flightText(html) {
  const re = /self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g;
  let m;
  let out = "";
  while ((m = re.exec(html))) out += JSON.parse(m[1]);
  return out;
}

function sliceByBytes(str, byteLen) {
  // React Flight T-rows declare their length in UTF-8 bytes.
  let bytes = 0;
  let j = 0;
  while (j < str.length && bytes < byteLen) {
    const cp = str.codePointAt(j);
    const b = cp < 0x80 ? 1 : cp < 0x800 ? 2 : cp < 0x10000 ? 3 : 4;
    if (bytes + b > byteLen) break;
    bytes += b;
    j += cp > 0xffff ? 2 : 1;
  }
  return str.slice(0, j);
}

// Parse React Flight rows so that "$14" style references can be resolved to
// their text chunks (T<hexlen>,<text> rows are length-delimited raw text).
function parseFlightRows(flight) {
  const rows = new Map();
  let i = 0;
  while (i < flight.length) {
    if (flight[i] === "\n") {
      i++;
      continue;
    }
    const m = /^([0-9a-f]+):/.exec(flight.slice(i));
    if (!m) {
      const n = flight.indexOf("\n", i);
      if (n < 0) break;
      i = n + 1;
      continue;
    }
    const id = m[1];
    i += m[0].length;
    if (flight[i] === "T") {
      const c = flight.indexOf(",", i);
      const len = parseInt(flight.slice(i + 1, c), 16);
      const text = sliceByBytes(flight.slice(c + 1), len);
      rows.set(id, text);
      i = c + 1 + text.length;
    } else {
      const n = flight.indexOf("\n", i);
      const end = n < 0 ? flight.length : n;
      rows.set(id, flight.slice(i, end));
      i = end;
    }
  }
  return rows;
}

function resolveRef(value, rows) {
  let v = value;
  const seen = new Set();
  while (typeof v === "string" && /^\$[0-9a-f]+$/.test(v) && !seen.has(v)) {
    seen.add(v);
    const id = v.slice(1);
    if (!rows.has(id)) break;
    v = rows.get(id);
  }
  return v;
}

function scanJsonString(text, key) {
  const k = `"${key}":`;
  const i = text.indexOf(k);
  if (i < 0) return null;
  let j = i + k.length;
  while (j < text.length && /\s/.test(text[j])) j++;
  if (text[j] !== '"') return null;
  const start = j;
  j++;
  let esc = false;
  for (; j < text.length; j++) {
    const c = text[j];
    if (esc) esc = false;
    else if (c === "\\") esc = true;
    else if (c === '"') {
      j++;
      break;
    }
  }
  try {
    return JSON.parse(text.slice(start, j));
  } catch {
    return null;
  }
}

function scanJsonValue(text, key, from = 0) {
  const k = `"${key}":`;
  const i = text.indexOf(k, from);
  if (i < 0) return null;
  let j = i + k.length;
  while (j < text.length && /\s/.test(text[j])) j++;
  const start = j;
  let depth = 0;
  let inStr = false;
  let esc = false;
  for (; j < text.length; j++) {
    const c = text[j];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') inStr = false;
    } else if (c === '"') inStr = true;
    else if (c === "{" || c === "[") depth++;
    else if (c === "}" || c === "]") {
      depth--;
      if (depth === 0) {
        j++;
        break;
      }
    }
  }
  try {
    return JSON.parse(text.slice(start, j));
  } catch {
    return null;
  }
}

const md = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\n+/g, " ");

function jsxValue(v) {
  if (typeof v === "string") return JSON.stringify(v);
  return `{${JSON.stringify(v)}}`;
}

function usageExample(name, demoProps) {
  const attrs = Object.entries(demoProps ?? {})
    .map(([k, v]) => `      ${k}=${jsxValue(v)}`)
    .join("\n");
  return `import ${name} from "./${name}";

export default function Example() {
  return (
    <${name}${attrs ? "\n" + attrs + "\n    " : ""}/>
  );
}
`;
}

function propsTable(props) {
  if (!props?.length) return "_No documented props._\n";
  const rows = props
    .map(
      (p) =>
        `| ${md(p.name)} | ${md(p.type)} | ${p.required ? "yes" : "no"} | ${md(p.defaultValue ?? "-")} | ${md(p.description)} |`
    )
    .join("\n");
  return `| Name | Type | Required | Default | Description |\n| --- | --- | --- | --- | --- |\n${rows}\n`;
}

function classify(codeReact, codeCss) {
  const js = codeReact ?? "";
  const css = codeCss ?? "";
  const hasRaf = /requestAnimationFrame/.test(js);
  const hasCanvas = /getContext\(|<canvas|WebGLRenderingContext|webgl/i.test(js);
  const hasTimeoutLoop = /setInterval|setTimeout/.test(js);
  const hasKeyframes = /@keyframes/.test(css);
  const hasAnim = /(^|[;{\s])animation\s*:/.test(css);
  const hasTransition = /transition\s*:/.test(css);
  const pointer = /onPointer|onMouse|pointermove|mousemove|onDrag|drag/i.test(js);
  const observes = /ResizeObserver|IntersectionObserver|MutationObserver/.test(js);
  const infinite = /infinite/.test(css);
  const technique = hasCanvas
    ? "Canvas/WebGL"
    : hasRaf
      ? "rAF"
      : hasKeyframes || hasAnim
        ? "纯 CSS 动画"
        : hasTransition
          ? "CSS 过渡"
          : "静态/其他";
  const loopable = infinite || (hasCanvas && !pointer) || (hasRaf && !pointer);
  return {
    technique,
    hasRaf,
    hasCanvas,
    hasTimeoutLoop,
    hasKeyframes,
    hasAnim,
    hasTransition,
    pointer,
    observes,
    infinite,
    loopable,
    videoFriendly: hasCanvas || hasRaf ? !pointer || infinite : infinite || (hasAnim && !pointer),
  };
}

const CORE_FILES = ["catalog.json", "SOURCE.md", "INDEX.md", "_tools", "components"];

async function main() {
  const listHtml = await fetchText(`${BASE}/components`);
  const slugs = [...new Set([...listHtml.matchAll(/href="\/components\/([a-z0-9-]+)"/g)].map((m) => m[1]))].sort();
  console.log(`Found ${slugs.length} component slugs`);

  const results = [];
  let done = 0;

  async function worker(queue) {
    while (queue.length) {
      const slug = queue.shift();
      try {
        const html = await fetchText(`${BASE}/components/${slug}`);
        const t = flightText(html);
        const rows = parseFlightRows(t);
        let anchor = -1;
        let from = 0;
        while (from < t.length) {
          const i = t.indexOf(`"id":"${slug}"`, from);
          if (i < 0) break;
          if (t.slice(i, i + 30000).includes('"codePaths"')) {
            anchor = i;
            break;
          }
          from = i + 1;
        }
        const seg = anchor >= 0 ? t.slice(anchor, anchor + 30000) : t;
        const codePaths = scanJsonValue(seg, "codePaths") ?? {};
        const reactPath = codePaths.react ?? "";
        const cssPath = codePaths.css ?? "";
        const entry = {
          slug,
          url: `${BASE}/components/${slug}`,
          name: scanJsonString(seg, "name"),
          shortDescription: scanJsonString(seg, "shortDescription"),
          longDescription: scanJsonString(seg, "longDescription"),
          category: scanJsonString(seg, "category"),
          tags: scanJsonValue(seg, "tags") ?? [],
          demoComponentName: scanJsonString(seg, "demoComponentName"),
          demoProps: scanJsonValue(seg, "demoProps") ?? {},
          controls: scanJsonValue(seg, "controls") ?? [],
          propsDefinition: scanJsonValue(seg, "propsDefinition") ?? [],
          codePaths,
          createdAt: scanJsonString(seg, "createdAt"),
          updatedAt: scanJsonString(seg, "updatedAt"),
          popularityScore: scanJsonValue(seg, "popularityScore"),
          codeReact: resolveRef(scanJsonString(seg, "codeReact"), rows) ?? "",
          codeCss: resolveRef(scanJsonString(seg, "codeCss"), rows) ?? "",
          dependencies: (() => {
            const cssIdx = seg.indexOf('"codeCss":');
            return scanJsonValue(seg, "dependencies", Math.max(0, cssIdx)) ?? [];
          })(),
        };
        results.push(entry);
        const dir = path.join(OUT, "components", slug);
        await fs.mkdir(dir, { recursive: true });
        const base = path.basename(reactPath || `${slug}.js`).replace(/\.(jsx?|tsx?)$/, "");
        const reactFile = path.basename(reactPath) || `${base}.js`;
        const cssFile = path.basename(cssPath) || `${base}.module.css`;
        await fs.writeFile(path.join(dir, reactFile), entry.codeReact);
        await fs.writeFile(path.join(dir, cssFile), entry.codeCss);
        const readme = [
          `# ${entry.name}`,
          "",
          `- **Category:** ${entry.category}`,
          `- **Tags:** ${(entry.tags || []).map((t) => t.name).join(", ")}`,
          `- **Page:** ${entry.url}`,
          `- **Source paths:** react \`${reactPath}\` · css \`${cssPath}\``,
          `- **Dependencies:** ${entry.dependencies.length ? entry.dependencies.join(", ") : "none (plain React + CSS Modules)"}`,
          `- **Added:** ${entry.createdAt} · **Updated:** ${entry.updatedAt}`,
          "",
          `> ${entry.shortDescription}`,
          "",
          entry.longDescription ?? "",
          "",
          "## Demo props",
          "",
          "```json",
          JSON.stringify(entry.demoProps, null, 2),
          "```",
          "",
          "## Usage example",
          "",
          "```jsx",
          usageExample(entry.demoComponentName || base, entry.demoProps).trimEnd(),
          "```",
          "",
          "## Props",
          "",
          propsTable(entry.propsDefinition),
        ].join("\n");
        await fs.writeFile(path.join(dir, "README.md"), readme);
        done++;
        if (done % 10 === 0) console.log(`  ${done}/${slugs.length}`);
      } catch (e) {
        console.error(`FAILED ${slug}: ${e.message}`);
      }
    }
  }

  const queue = slugs.slice();
  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker(queue)));

  results.sort((a, b) => (a.category ?? "").localeCompare(b.category ?? "") || a.slug.localeCompare(b.slug));
  const catalog = {
    source: BASE,
    fetchedAt: new Date().toISOString(),
    count: results.length,
    categories: Object.fromEntries(
      [...new Set(results.map((r) => r.category))].sort().map((c) => [c, results.filter((r) => r.category === c).length])
    ),
    components: results.map((r) => ({ ...r, classification: classify(r.codeReact, r.codeCss) })),
  };
  await fs.writeFile(path.join(OUT, "catalog.json"), JSON.stringify(catalog, null, 2));
  console.log(`Wrote ${results.length} components -> ${OUT}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

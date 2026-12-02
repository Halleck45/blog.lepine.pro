// Compiles the Tailwind classes used across the site into assets/css/tailwind.css,
// so that pages no longer compile Tailwind in the browser at every load.
// Usage: npm install --no-save tailwindcss@4 && node scripts/build-tailwind.mjs
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, extname } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(join(process.cwd(), 'noop.js'));
const entry = process.env.TAILWIND_DIR ? join(process.env.TAILWIND_DIR, 'dist/lib.js') : require.resolve('tailwindcss');
const root = process.env.TAILWIND_DIR || dirname(dirname(entry));
const tailwind = await import(pathToFileURL(entry).href);
const compile = tailwind.compile || tailwind.default.compile;

const SOURCES = ['_layouts', '_includes', '_posts', '_drafts', '_nav_menu_items', '_plugins', 'about', 'work', 'assets/js', 'index.html'];
const EXTENSIONS = new Set(['.html', '.md', '.markdown', '.js', '.rb', '.yml', '.xml']);

function* files(path) {
  let stat;
  try { stat = statSync(path); } catch { return; }
  if (stat.isFile()) { if (EXTENSIONS.has(extname(path))) yield path; return; }
  for (const name of readdirSync(path)) if (!name.startsWith('.')) yield* files(join(path, name));
}

// Every token that could be a class name. Unknown ones are ignored by the compiler.
const candidates = new Set();
for (const source of SOURCES) {
  for (const file of files(source)) {
    for (const token of readFileSync(file, 'utf8').split(/[\s"'`<>=;{}]+/)) {
      if (token && token.length < 120) candidates.add(token);
    }
  }
}

const compiler = await compile('@import "tailwindcss";', {
  base: process.cwd(),
  loadStylesheet: async (id, base) => {
    const path = id === 'tailwindcss' ? join(root, 'index.css') : join(root, id.replace(/^tailwindcss\//, ''));
    return { path, base: dirname(path), content: readFileSync(path, 'utf8') };
  },
});
const css = compiler.build([...candidates]);
writeFileSync('assets/css/tailwind.css', css);
console.log(`assets/css/tailwind.css: ${(css.length / 1024).toFixed(1)} KB from ${candidates.size} candidates`);

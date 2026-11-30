// Builds last-exodus-standalone.html: index.html with three.js embedded,
// so the game runs fully offline (double-click the file, no internet needed).
//
//   npm install three@0.160.0   (once, in this folder or any parent)
//   node tools/build-standalone.mjs [path/to/three.module.min.js]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
let threePath = process.argv[2];
if (!threePath) {
  try { threePath = createRequire(join(root, 'package.json')).resolve('three/build/three.module.min.js'); }
  catch { console.error('three@0.160.0 not found. Run "npm install three@0.160.0" or pass the path to three.module.min.js'); process.exit(1); }
}
if (!existsSync(threePath)) { console.error('Not found: ' + threePath); process.exit(1); }
const three = readFileSync(threePath, 'utf8');
if (!/REVISION\s*=\s*"160"/.test(three) && !three.includes('"160"')) console.warn('Warning: the game was written against three.js r160.');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const marker = '<script type="text/plain" id="three-inline"></script>';
if (!html.includes(marker)) { console.error('Marker not found in index.html'); process.exit(1); }
// "</script" must not appear inside the embedded text
const safe = three.replace(/<\/script/gi, '<\\/script');
const out = html.replace(marker, `<script type="text/plain" id="three-inline">${safe}</script>`);
writeFileSync(join(root, 'last-exodus-standalone.html'), out);
console.log(`Wrote last-exodus-standalone.html (${(out.length/1024/1024).toFixed(2)} MB)`);

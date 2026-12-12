// Build de TESTE com esbuild (sem Vite). Troca Anime.js pelo stub de teste.
// O build REAL de produção é `npm run build` (Vite) e usa as bibliotecas reais.
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
let esbuild;
for (const p of [process.env.ESBUILD_PATH, 'esbuild', '/opt/npm-tools/node_modules/esbuild']) {
  if (!p) continue; try { esbuild = require(p); break; } catch (e) { /* tenta o próximo */ }
}
if (!esbuild) { console.error('esbuild não encontrado (npm i -D esbuild).'); process.exit(1); }

const out = path.join(root, 'dist-test');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.cpSync(path.join(root, 'public'), out, { recursive: true });

await esbuild.build({
  entryPoints: [path.join(root, 'src/scripts/main.js')],
  bundle: true, format: 'esm', outdir: out, minify: false, sourcemap: false,
  loader: { '.webp': 'file', '.png': 'file', '.gif': 'file', '.jpg': 'file' }, assetNames: 'assets/[name]-[hash]',
  alias: { 'animejs/lib/anime.es.js': path.join(root, 'tests/stubs/anime.js') },
  logLevel: 'warning',
});
for (const f of [
  'index.html', 'doacao-de-alimentos.html', 'realeza-indiana.html',
  'projeto-fake-fraud.html', 'projeto-ecoviva.html', 'projeto-so-nois.html',
]) {
  const html = fs.readFileSync(path.join(root, f), 'utf8')
    .replace('<script type="module" src="/src/scripts/main.js"></script>', '<link rel="stylesheet" href="./main.css"><script type="module" src="./main.js"></script>');
  fs.writeFileSync(path.join(out, f), html);
}
console.log('dist-test pronto:', fs.readdirSync(out).join(', '));

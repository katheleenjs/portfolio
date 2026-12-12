#!/usr/bin/env node
// Validação de traduções: paridade PT/EN/ES, valores vazios e chaves usadas no código.
//   node scripts/validate-i18n.mjs        → sai com 1 se houver qualquer problema
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = async (l) => (await import(pathToFileURL(path.join(root, 'src/i18n', `${l}.js`)).href)).default;
const dict = { pt: await load('pt'), en: await load('en'), es: await load('es') };
const errors = []; const warns = [];

const all = new Set(Object.values(dict).flatMap((d) => Object.keys(d)));
for (const [l, d] of Object.entries(dict)) {
  for (const k of all) if (!(k in d)) errors.push(`[${l}] chave ausente: ${k}`);
  for (const [k, v] of Object.entries(d)) if (!String(v).trim()) errors.push(`[${l}] vazio: ${k}`);
}
// só <em> é permitido em HTML de tradução
for (const [l, d] of Object.entries(dict)) for (const [k, v] of Object.entries(d)) {
  const tags = (v.match(/<\/?([a-z]+)/gi) || []).map((x) => x.replace(/<\/?/, ''));
  if (tags.some((t) => t !== 'em')) errors.push(`[${l}] HTML não permitido em ${k}`);
}
// textos iguais ao PT em EN/ES (informativo: pode ser nome próprio)
const same = Object.keys(dict.pt).filter((k) => dict.en[k] === dict.pt[k] && dict.pt[k].length > 28);
if (same.length) warns.push(`EN igual ao PT (${same.length}): ${same.slice(0, 5).join(', ')}`);

// chaves referenciadas no código: tx('a.b'), th('a.b'), ta('x','a.b'), t('a.b'), data-i18n="a.b", 'a.b' em dados
const ns = new Set(Object.keys(dict.pt).map((k) => k.split('.')[0]));
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); e.isDirectory() ? walk(f) : /\.(js|html)$/.test(e.name) && files.push(f); } })(path.join(root, 'src'));
files.push(path.join(root, 'index.html'), path.join(root, 'doacao-de-alimentos.html'), path.join(root, 'realeza-indiana.html'));
const used = new Set();
const re = /['"`]((?:[a-z][a-z0-9]*)(?:\.(?:[a-zA-Z0-9]+|\$\{[^}]+\}))+)['"`]/g;
for (const f of files) {
  if (f.includes(`${path.sep}i18n${path.sep}`)) continue;
  const src = fs.readFileSync(f, 'utf8');
  for (const m of src.matchAll(re)) {
    const key = m[1];
    if (!ns.has(key.split('.')[0])) continue;
    if (key.includes('${')) {            // chave dinâmica: valida o padrão contra o dicionário
      const rx = new RegExp('^' + key.replace(/\$\{[^}]+\}/g, '[^.]+').replace(/\./g, '\\.') + '$');
      if (!Object.keys(dict.pt).some((k) => rx.test(k))) errors.push(`${path.relative(root, f)}: padrão sem correspondência: ${key}`);
      Object.keys(dict.pt).filter((k) => rx.test(k)).forEach((k) => used.add(k));
    } else {
      used.add(key);
      if (!(key in dict.pt)) errors.push(`${path.relative(root, f)}: chave inexistente: ${key}`);
    }
  }
  for (const m of src.matchAll(/'(proj|box|fw|collage|scrap|case|edu|skills|ph)\.'\s*\+\s*/g)) { /* composição manual coberta abaixo */ }
}
// composições com '+' (ex.: 'proj.' + p.id + '.desc'): aceita se existir algum par ns.*
const unused = [...all].filter((k) => !used.has(k));
// chaves montadas por concatenação: considera usadas por prefixo
const concat = ['proj.fakefraud.', 'proj.ecoviva.', 'proj.sonois.', 'proj.doacao.', 'box.', 'fw.', 'nav.', 'skills.i.', 'meta.title.', 'meta.desc.'];
const reallyUnused = unused.filter((k) => !concat.some((p) => k.startsWith(p)));
if (reallyUnused.length) warns.push(`chaves sem uso aparente (${reallyUnused.length}): ${reallyUnused.slice(0, 8).join(', ')}`);

console.log(`Chaves: ${all.size} por idioma (pt/en/es). Arquivos varridos: ${files.length}.`);
warns.forEach((w) => console.log('  ~ ' + w));
if (errors.length) { console.error(`\n✖ ${errors.length} problema(s):`); errors.slice(0, 60).forEach((e) => console.error('  - ' + e)); process.exit(1); }
console.log('✔ Traduções completas e consistentes nos três idiomas');

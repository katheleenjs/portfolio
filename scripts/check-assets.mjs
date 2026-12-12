#!/usr/bin/env node
// Verifica assets locais usados pelos widgets e a presença de traduções por idioma.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { playlist } from '../src/data/playlist.js';
import { nowStatus } from '../src/data/now.js';
import { dictionaries } from '../src/i18n/index.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const langs = ['pt', 'en', 'es'];
const errors = [];
if (!Array.isArray(playlist) || playlist.length === 0) errors.push('playlist vazia');
if (playlist.length !== 3) errors.push('a playlist deve manter três faixas');
if (playlist[0]?.src !== './assets/audio/zephiramusic-lo-fi-581502.mp3') errors.push('a faixa fornecida deve ocupar a posição 01 / 03');
for (const [index, track] of (playlist || []).entries()) {
  const hasLocalizedTitle = track?.title && langs.every((lang) => typeof track.title[lang] === 'string' && track.title[lang].trim());
  if (!track?.titleKey && !hasLocalizedTitle) { errors.push(`faixa ${index + 1}: título ausente`); continue; }
  for (const lang of langs) {
    if (track.titleKey && !dictionaries[lang][track.titleKey]) errors.push(`faixa ${index + 1}: título ausente em ${lang}`);
    if (track.descriptionKey && !dictionaries[lang][track.descriptionKey]) errors.push(`faixa ${index + 1}: descrição ausente em ${lang}`);
  }
  if (track.src == null && track.type === 'pending') continue;
  if (typeof track.src !== 'string' || !track.credit) { errors.push(`faixa ${index + 1}: src ou crédito ausente`); continue; }
  const isLocal = typeof track.src === 'string' && track.src.startsWith('./assets/audio/');
  const isHttpsStream = typeof track.src === 'string' && /^https:\/\//i.test(track.src);
  if (!isLocal && !isHttpsStream) errors.push(`faixa ${index + 1}: use caminho local ./assets/audio/ ou URL direta HTTPS`);
  if (isLocal) {
    const local = path.join(root, 'public', track.src.replace(/^\.\//, ''));
    if (!fs.existsSync(local)) errors.push(`arquivo de áudio não encontrado: ${track.src}`);
    else if (fs.statSync(local).size < 1000) errors.push(`arquivo de áudio parece vazio: ${track.src}`);
  }
  if (isHttpsStream) {
    try { const url = new URL(track.src); if (url.protocol !== 'https:') errors.push(`faixa ${index + 1}: streams devem usar HTTPS`); }
    catch { errors.push(`URL de áudio inválida: ${track.src}`); }
  }
}
for (const lang of langs) if (!nowStatus[lang]) errors.push(`Now sem texto em ${lang}`);
const hero = fs.readFileSync(path.join(root, 'src/components/hero.js'), 'utf8');
if (/<audio[^>]*\bautoplay\b/i.test(hero)) errors.push('o mini player não pode ter autoplay');
if (!/data-player-toggle/.test(hero) || !/data-player-prev/.test(hero) || !/data-player-next/.test(hero)) errors.push('controles do mini player ausentes');

const stickerComponent = fs.readFileSync(path.join(root, 'src/components/stickers.js'), 'utf8');
const stickerScript = fs.readFileSync(path.join(root, 'src/scripts/stickers.js'), 'utf8');
const principleStickers = (stickerComponent.match(/principle\(\d,/g) || []).length;
if (principleStickers !== 3) errors.push('são esperados 3 stickers de princípios no Hero');
const beyond = fs.readFileSync(path.join(root, 'src/components/beyond.js'), 'utf8');
if (/beyondStickers|sticker-layer--beyond|sticker--ux-badge|sticker--location-tag/.test(beyond)) {
  errors.push('stickers externos ainda aparecem na seção Além das telas');
}
if (!stickerComponent.includes('data-sticker-reset')) errors.push('botão de organizar stickers ausente');
if (!stickerScript.includes('pointerdown') || !stickerScript.includes('pointermove') || !stickerScript.includes('pointerup')) errors.push('Pointer Events dos stickers incompletos');
if (!fs.readFileSync(path.join(root, 'src/scripts/main.js'), 'utf8').includes('initStickers()')) errors.push('initStickers não foi ativado em main.js');

const cases = ['fake-fraud.html', 'ecoviva.html', 'sn.html'];
for (const file of cases) {
  const html = fs.readFileSync(path.join(root, 'public/casos', file), 'utf8');
  if (!html.includes('case-tldr')) errors.push(`TL;DR ausente em ${file}`);
}
if (!fs.existsSync(path.join(root, 'realeza-indiana.html'))) errors.push('página de estágio do Realeza Indiana ausente');
if (errors.length) {
  console.error('Falhas nos assets/features:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
const playableTracks = playlist.filter((track) => typeof track.src === 'string' && track.src.trim()).length;
console.log(`Assets/features: ${playlist.length} slots lo-fi, ${playableTracks} áudios disponíveis, Now em 3 idiomas, 3 stickers do Hero e TL;DR nos ${cases.length} cases. OK.`);

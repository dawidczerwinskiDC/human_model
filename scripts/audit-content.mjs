#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const dataSrc = fs.readFileSync(path.join(ROOT, 'src/data.ts'), 'utf8');
const aiServiceSrc = fs.readFileSync(path.join(ROOT, 'src/aiService.ts'), 'utf8');
const panelSrc = fs.readFileSync(path.join(ROOT, 'src/ui/aiTracerPanel.ts'), 'utf8');
const pathfinderSrc = fs.readFileSync(path.join(ROOT, 'src/graphPathfinder.ts'), 'utf8');

const errors = [];
const warnings = [];

function parseArray(src, name) {
  const m = src.match(new RegExp(`export const ${name}[^=]*=\\s*\\[([\\s\\S]*?)\\n\\];`));
  if (!m) return [];
  const items = m[1].match(/\{[^{}]+\}/g) || [];
  return items.map((it) => {
    const d = {};
    for (const k of ['id', 'from', 'to', 'type', 'direction', 'title', 'label', 'group', 'description', 'psychology', 'philosophy', 'science', 'lifehack']) {
      const km = it.match(new RegExp(`${k}\\s*:\\s*(['"\`])([\\s\\S]*?)\\1`));
      if (km) d[k] = km[2];
    }
    return d;
  }).filter((d) => d.id);
}

const mikroNodes = parseArray(dataSrc, 'MIKRO_NODES');
const mikroLinks = parseArray(dataSrc, 'MIKRO_LINKS');
const makroNodes = parseArray(dataSrc, 'MAKRO_NODES');
const makroLinks = parseArray(dataSrc, 'MAKRO_LINKS');

// 1. Referential integrity
function checkGraph(name, nodes, links) {
  const ids = new Set(nodes.map((n) => n.id));
  const seenLinkIds = new Set();
  const degree = new Map([...ids].map((id) => [id, 0]));

  for (const l of links) {
    if (!ids.has(l.from)) errors.push(`[${name}] Link ${l.id} references unknown from="${l.from}"`);
    if (!ids.has(l.to)) errors.push(`[${name}] Link ${l.id} references unknown to="${l.to}"`);
    if (seenLinkIds.has(l.id)) errors.push(`[${name}] Duplicate link id "${l.id}"`);
    seenLinkIds.add(l.id);
    degree.set(l.from, (degree.get(l.from) || 0) + 1);
    degree.set(l.to, (degree.get(l.to) || 0) + 1);
  }

  for (const [id, deg] of degree.entries()) {
    if (deg === 0) {
      warnings.push(`[${name}] Orphan node with degree 0: ${id}`);
    }
  }
}

checkGraph('MIKRO', mikroNodes, mikroLinks);
checkGraph('MAKRO', makroNodes, makroLinks);

// 2. Banned P0 scientific myths, humanities blunders & medical advice
const bannedPatterns = [
  { re: /ego depletion/i, msg: 'Debunked Ego Depletion model found' },
  { re: /power posing/i, msg: 'Debunked Power Posing found' },
  { re: /\bNLP\b/, msg: 'Pseudoscientific NLP reference found' },
  { re: /połknij ibuprofen/i, msg: 'Unsolicited pharmacological advice (ibuprofen) found' },
  { re: /korę obwodową/i, msg: 'Nonexistent anatomical term "kora obwodowa" found' },
  { re: /jądra skrzyżowanego/i, msg: 'Anatomical typo "jądra skrzyżowanego" (use nadskrzyżowaniowego)' },
  { re: /fMRI z opóźnieniem 200/i, msg: 'Physically impossible 200-500ms fMRI claim found' },
  { re: /Pamięć Komórkowa/i, msg: 'Unscientific "Pamięć Komórkowa" label found' },
  { re: /Epiktet:\s*Rozmyślania/i, msg: 'Misattributed book title: Epictetus did not write Rozmyślania' },
  { re: /nie będziemy poprawiali/i, msg: 'Szymborska misquote ("poprawiali" -> "repetować")' },
  { re: /męże z załogi/i, msg: 'Garbled AI pseudo-translation of Baudelaire Albatros' },
  { re: /substancji myślanej/i, msg: 'Descartes lexical/doctrinal error ("myślanej" -> "myślącej" / dualism)' },
  { re: /Model A-B-C (?:Aarona )?Becka/i, msg: 'Misattributed A-B-C model (belongs to Albert Ellis, not Beck)' },
  { re: /wyuczona beznadziejność/i, msg: 'Terminology slip ("wyuczona beznadziejność" -> "wyuczona bezradność")' },
  { re: /o 65%/i, msg: 'Bogus ASTD 65% accountability stat found' },
  { re: /93% trafnością predykcji/i, msg: 'Unqualified Gottman 93% postdiction stat found' },
  { re: /Pole Broca wyciszające/i, msg: 'Wrong brain region for affect labeling (use rVLPFC)' },
  { re: /Teoria poliwagalna Stephena Porgesa/i, msg: 'Uncritical Polyvagal Theory citation found' },
  { re: /stresoogennej/i, msg: 'Typo "stresoogennej" found' },
  { re: /dają kora czołowej/i, msg: 'Typo "dają kora czołowej" found' },
  { re: /w jadrze półleżącym/i, msg: 'Typo "w jadrze" found' },
  { re: /uderzenia w stoł\b/i, msg: 'Typo "stoł" found' },
  { re: /Sęgasz/i, msg: 'Corrupted NFD typo "Sęgasz" found' },
  { re: /Cztery Jeźdźcy/i, msg: 'Grammar error "Cztery Jeźdźcy" -> "Czterej Jeźdźcy"' },
  { re: /tożsamość rolizowaną/i, msg: 'Neologism "rolizowaną" found' },
  { re: /\b(?:Peirce a|Merleau-Ponty ego|Bowlby ego|Sartre owskie)\b/, msg: 'Missing apostrophe in foreign name inflection' }
];

for (const [fname, content] of [
  ['src/data.ts', dataSrc],
  ['src/aiService.ts', aiServiceSrc],
  ['src/ui/aiTracerPanel.ts', panelSrc]
]) {
  for (const { re, msg } of bannedPatterns) {
    if (re.test(content)) {
      errors.push(`[${fname}] ${msg} (pattern: ${re})`);
    }
  }
}

// 3. Technical invariants
if (/gemini-1\.5-flash/.test(aiServiceSrc)) {
  errors.push('[src/aiService.ts] Deprecated gemini-1.5-flash still referenced');
}
if (/storyNodes\.splice\(/.test(pathfinderSrc) && /'m1'/.test(pathfinderSrc)) {
  errors.push('[src/graphPathfinder.ts] Forced m1 injection still present');
}
if (!/direction === 'both'/.test(pathfinderSrc)) {
  errors.push('[src/graphPathfinder.ts] Directed BFS guard (direction === "both") missing');
}
if (!/116 123/.test(panelSrc) || !/RODO/.test(panelSrc)) {
  errors.push('[src/ui/aiTracerPanel.ts] Non-clinical / RODO art. 9 / crisis support notice missing');
}

console.log(`Audit summary: MIKRO=${mikroNodes.length} nodes/${mikroLinks.length} links, MAKRO=${makroNodes.length} nodes/${makroLinks.length} links`);
if (warnings.length > 0) {
  console.log(`\nWARNINGS (${warnings.length}):`);
  warnings.forEach((w) => console.log('  - ' + w));
}
if (errors.length > 0) {
  console.error(`\nERRORS (${errors.length}):`);
  errors.forEach((e) => console.error('  ✗ ' + e));
  process.exit(1);
}
console.log('\nPASS: All Editorial CI assertions passed with 0 errors.');

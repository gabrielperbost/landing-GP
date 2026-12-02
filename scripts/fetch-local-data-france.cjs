#!/usr/bin/env node
/* Prix (base DVF, DGFiP / data.gouv.fr, ventes 2024-2025, un seul lot par mutation) et population
 * (INSEE via geo.api.gouv.fr) des grandes villes hors Île-de-France, même méthode que le 92 et Paris.
 * Résultat : src/content/localDataFrance.json.   node scripts/fetch-local-data-france.cjs */
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const YEARS = [2024, 2025];

function parseCsv(text) {
  const rows = []; let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else quoted = false; } else field += c; }
    else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (c !== '\r') field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}
const median = list => { const a = [...list].sort((x, y) => x - y); const m = a.length >> 1; return a.length ? (a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2) : null; };

function analyse(rows) {
  const head = rows[0]; const col = Object.fromEntries(head.map((n, i) => [n, i]));
  const byMutation = new Map();
  for (const r of rows.slice(1)) {
    if (r[col.nature_mutation] !== 'Vente') continue;
    const id = r[col.id_mutation];
    if (!byMutation.has(id)) byMutation.set(id, []);
    byMutation.get(id).push(r);
  }
  const flats = [], houses = [];
  for (const group of byMutation.values()) {
    const locals = group.filter(r => ['Appartement', 'Maison', 'Local industriel. commercial ou assimilé'].includes(r[col.type_local]));
    if (locals.length !== 1) continue;
    const r = locals[0]; const price = Number(r[col.valeur_fonciere]); const area = Number(r[col.surface_reelle_bati]);
    if (!(price > 20000) || !(area >= 9)) continue;
    const perM2 = price / area;
    if (perM2 < 1500 || perM2 > 25000) continue;
    (r[col.type_local] === 'Appartement' ? flats : r[col.type_local] === 'Maison' ? houses : []).push({ price, area, perM2 });
  }
  const summary = list => ({ sales: list.length, medianPerM2: list.length ? Math.round(median(list.map(x => x.perM2))) : null, medianPrice: list.length ? Math.round(median(list.map(x => x.price))) : null, medianArea: list.length ? Math.round(median(list.map(x => x.area))) : null });
  return { flats: summary(flats), houses: summary(houses) };
}

async function get(url) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try { const res = await fetch(url, { redirect: 'follow' }); if (!res.ok) throw new Error(String(res.status)); return res.text(); }
    catch (error) { if (attempt === 3) throw new Error(`${url} : ${error.message}`); await new Promise(r => setTimeout(r, 800 * attempt)); }
  }
}

// Grandes villes hors Île-de-France où GP Finances accompagne des clients (à distance).
// Lyon et Marseille : la base DVF est publiée par arrondissement municipal, les ventes sont additionnées.
const VILLES_FRANCE = {
  lyon: { dep: '69', commune: '69123', insee: ['69381', '69382', '69383', '69384', '69385', '69386', '69387', '69388', '69389'] },
  marseille: { dep: '13', commune: '13055', insee: Array.from({ length: 16 }, (_, i) => String(13201 + i)) },
  toulouse: { dep: '31', commune: '31555', insee: ['31555'] },
  bordeaux: { dep: '33', commune: '33063', insee: ['33063'] },
  strasbourg: { dep: '67', commune: '67482', insee: [] }, // Alsace-Moselle : absente de DVF (livre foncier)
  'chamonix-mont-blanc': { dep: '74', commune: '74056', insee: ['74056'] }
};
(async () => {
  const out = { retrievedAt: new Date().toISOString().slice(0, 10), years: YEARS, sources: { prices: 'DGFiP, base DVF (Demandes de valeurs foncières), data.gouv.fr', population: 'INSEE, via API Géo (geo.api.gouv.fr)' }, cities: {} };
  for (const [slug, v] of Object.entries(VILLES_FRANCE)) {
    let rows = [];
    for (const year of YEARS) for (const code of v.insee) {
      const r = parseCsv(await get(`https://files.data.gouv.fr/geo-dvf/latest/csv/${year}/communes/${v.dep}/${code}.csv`));
      rows = rows.length ? rows.concat(r.slice(1)) : r;
    }
    const stats = rows.length ? analyse(rows) : { flats: { sales: 0 }, houses: { sales: 0 } };
    const geo = JSON.parse(await get(`https://geo.api.gouv.fr/communes/${v.commune}?fields=nom,population,codesPostaux`));
    out.cities[slug] = { insee: v.commune, nom: geo.nom, population: geo.population, codesPostaux: geo.codesPostaux, ...stats };
    console.log(`${geo.nom.padEnd(22)} pop ${geo.population}  appart. ${stats.flats.sales} ventes ${stats.flats.medianPerM2} €/m² (prix médian ${stats.flats.medianPrice} €)  maisons ${stats.houses.sales} ventes ${stats.houses.medianPerM2} €/m² (${stats.houses.medianPrice} €)`);
  }
  fs.writeFileSync(path.join(ROOT, 'src', 'content', 'localDataFrance.json'), JSON.stringify(out, null, 1));
  console.log('Écrit : src/content/localDataFrance.json');
})().catch(error => { console.error(error); process.exit(1); });

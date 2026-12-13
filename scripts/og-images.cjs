'use strict';
// Génère les images de partage (1200 x 630) des rubriques : maquettes/.../assets/og-<rubrique>.jpg
// À relancer seulement si le design change :  node scripts/og-images.cjs   (macOS : Chrome + sips)
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { execFileSync } = require('node:child_process');

const ASSETS = path.join(__dirname, '..', 'maquettes', 'gp-finances-2026-09-22', 'assets');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const IMAGES = {
  'site': ['Courtier indépendant', 'Assurance de prêt, PER,<br><em>assurance-vie.</em>', 'Conseil personnalisé · Partout en France'],
  'assurance-vie': ['Les conseils de GP Finances', 'Assurance-vie :<br><em>comprendre pour bien placer.</em>', 'Fiscalité · Fonds en euros · Transmission'],
  'per': ['Les conseils de GP Finances', 'PER et épargne retraite :<br><em>l’essentiel, clairement.</em>', 'Économie d’impôt · Plafonds · Sortie en capital'],
  'assurance-emprunteur': ['Les conseils de GP Finances', 'Assurance de prêt :<br><em>payez le juste prix.</em>', 'Loi Lemoine · Garanties · Taux de crédit'],
  'prevoyance': ['Les conseils de GP Finances', 'Prévoyance :<br><em>protégez vos revenus.</em>', 'Arrêt de travail · Invalidité · Décès'],
  'mutuelle': ['Les conseils de GP Finances', 'Mutuelle santé :<br><em>les bonnes garanties.</em>', 'Remboursements · Résiliation · Retraite'],
  'regroupement-credits': ['Les conseils de GP Finances', 'Regroupement de crédits :<br><em>respirer à nouveau.</em>', 'Mensualités · Endettement · Calcul'],
};

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'og-'));
for (const [key, [eyebrow, title, tags]] of Object.entries(IMAGES)) {
  const html = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="file://${ASSETS}/fonts.css"><style>
  *{margin:0;box-sizing:border-box}html,body{width:1200px;height:630px;overflow:hidden}
  body{background:#0d1f3c;color:#fff;font-family:'DM Sans',Arial,sans-serif;padding:72px 84px;display:flex;flex-direction:column;justify-content:space-between;position:relative}
  body:after{content:'';position:absolute;right:-140px;top:-140px;width:520px;height:520px;border-radius:50%;border:2px solid #c9a84c33}
  .brand{display:flex;align-items:center;gap:18px;font-size:30px;font-weight:700;letter-spacing:-.03em}.brand b{color:#c9a84c;font-weight:600}
  .mark{display:grid;place-items:center;width:64px;height:68px;border-radius:14px;background:#fff;color:#0d1f3c;font-family:'Playfair Display',Georgia,serif;font-size:34px;font-weight:500}
  .eyebrow{display:flex;align-items:center;gap:16px;color:#e8c97a;font-size:20px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;margin-bottom:26px}.eyebrow:before{content:'';width:36px;height:2px;background:#c9a84c}
  h1{font-family:'Playfair Display',Georgia,serif;font-weight:500;font-size:66px;line-height:1.12;letter-spacing:-.03em}h1 em{font-style:normal;color:#e8c97a}
  .foot{display:flex;justify-content:space-between;align-items:center;color:#c0c8d1;font-size:21px;border-top:1px solid #ffffff22;padding-top:26px}.foot b{color:#fff;font-weight:600}
  </style><div class="brand"><span class="mark">GP</span><span>GP <b>FINANCES</b></span></div>
  <div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1></div>
  <div class="foot"><span>${tags}</span><b>gp-finances.fr</b></div>`;
  const file = path.join(tmp, key + '.html');
  fs.writeFileSync(file, html);
  const png = path.join(tmp, key + '.png');
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1200,630', '--virtual-time-budget=3000', `--screenshot=${png}`, 'file://' + file], { stdio: 'ignore' });
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '85', png, '--out', path.join(ASSETS, `og-${key}.jpg`)], { stdio: 'ignore' });
  console.log('og-' + key + '.jpg');
}
fs.rmSync(tmp, { recursive: true, force: true });

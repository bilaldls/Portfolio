// Génère les deux CV en PDF (FR et EN) à partir de src/data.ts : « npm run cv ».
// Même source que le site : un intitulé, une date ou un chiffre se change dans src/data.ts, nulle part ailleurs.
//
// Règle : chaque CV tient sur UNE page A4. S'il déborde, le script s'arrête en erreur :
// raccourcir le texte dans src/data.ts, ne pas réduire la police (9,5 pt) ni les marges.
//
// Besoin : Node 24 (il lit le .ts directement) et Google Chrome, ou CHROME_PATH=/chemin/vers/chrome.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { site, cv, interests } from '../src/data.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const chrome =
  process.env.CHROME_PATH ??
  ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
if (!chrome) throw new Error('Google Chrome introuvable. Indiquer son chemin : CHROME_PATH=... npm run cv');

// Libellés du gabarit (le contenu, lui, vient de src/data.ts)
const T = {
  fr: { out: site.cv, doc: 'CV', profile: 'Profil', exp: 'Expériences', proj: 'Projets techniques', skills: 'Compétences techniques', edu: 'Formation', misc: 'Langues et centres d’intérêt', engagement: 'Engagement :', interests: 'Intérêts :' },
  en: { out: site.cvEn, doc: 'Resume', profile: 'Profile', exp: 'Experience', proj: 'Technical projects', skills: 'Technical skills', edu: 'Education', misc: 'Languages & interests', engagement: 'Service:', interests: 'Interests:' },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// **gras**, et espaces insécables : avant « : ; ! ? », avant une unité, dans « 100 % »
const md = (s) =>
  esc(s)
    .replace(/ ([:;!?])/g, '\u00a0$1')
    .replace(/(\d) (%|Go\b|GB\b|M\b|km\b)/g, '$1\u00a0$2')
    // pas de coupure de ligne dans un mot composé (« X-rays », « ResNet-50 »)
    .replace(/[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+/gu, '<span class="nb">$&</span>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const host = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const ul = (items) => (items.length ? `<ul>${items.map((i) => `<li>${md(i)}</li>`).join('')}</ul>` : '');

function html(l) {
  const t = T[l];
  const row = (e) => `
    <div class="row">
      <p><strong>${md(e.title[l])}</strong>${e.titleNote?.[l] ? ` ${md(e.titleNote[l])}` : ''} — ${md(e.org)}${e.orgNote ? `, ${md(e.orgNote[l])}` : ''}</p>
      <p class="when">${md([e.dates[l], e.where?.[l]].filter(Boolean).join(' · '))}</p>
    </div>${e.sub ? `<p class="sub">${md(e.sub[l])}</p>` : ''}`;
  const contact = [
    `<a class="mail" href="mailto:${site.email}">${site.email}</a>`,
    esc(site.phone),
    `<a href="${site.url}">${host(site.url)}</a>`,
    `<a href="${site.github}">${host(site.github)}</a>`,
    `<a href="${site.linkedin}">${host(site.linkedin)}</a>`,
  ].join('<span class="sep">·</span>');
  const e = cv.engagement;

  return `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<title>${site.name} · ${t.doc}</title>
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  /* Gabarit repris du CV d'octobre 2026 : Arial 9,5 pt, interligne simple (1,15), marges de 12,7 mm, bleu #1f395f */
  body { width: 210mm; padding: 10.5mm 12.7mm 10mm; background: #fff; color: #000; font: 9.5pt/1.15 Arial, Helvetica, sans-serif; }
  a { color: inherit; text-decoration: none; }
  h1 { font-size: 20pt; line-height: 1.1; color: #1f395f; text-align: center; }
  .headline { font-size: 11.5pt; font-weight: 700; text-align: center; margin-top: 1pt; }
  .contact, .avail { font-size: 9pt; text-align: center; margin-top: 2pt; }
  .contact .mail { font-style: italic; }
  .sep { margin: 0 .55em; }
  .nb { white-space: nowrap; }
  .avail { color: #545454; margin-top: 1pt; }
  h2 { font-size: 10pt; color: #1f395f; text-transform: uppercase; letter-spacing: .09em; border-bottom: 1.2pt solid #1f395f; padding-bottom: 1pt; margin: 8.5pt 0 3pt; }
  .profile { text-align: justify; }
  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 14pt; margin-top: 3.5pt; }
  h2 + .row { margin-top: 0; }
  .when { flex: none; font-size: 9pt; font-style: italic; color: #545454; white-space: nowrap; }
  .sub { font-size: 9pt; font-style: italic; color: #545454; }
  ul { list-style: none; }
  li { position: relative; padding-left: 14pt; margin-top: .9pt; }
  li::before { content: '•'; position: absolute; left: 5pt; }
</style>
</head>
<body>
  <h1>${site.name}</h1>
  <p class="headline">${md(cv.headline[l])}</p>
  <p class="contact">${contact}</p>
  <p class="avail">${md(cv.mobility[l])}<br>${md(cv.status[l])}</p>

  <h2>${t.profile}</h2>
  <p class="profile">${md(cv.profile[l])}</p>

  <h2>${t.exp}</h2>
  ${cv.experiences.map((x) => row(x) + ul(x.bullets?.[l] ?? [x.text])).join('')}

  <h2>${t.proj}</h2>
  ${ul(cv.projects.map((p) => p[l]))}

  <h2>${t.skills}</h2>
  ${ul(cv.skills.map((s) => s[l]))}

  <h2>${t.edu}</h2>
  ${cv.education.map(row).join('')}

  <h2>${t.misc}</h2>
  <p>${md(cv.languages[l])}</p>
  <p><strong>${md(t.engagement)}</strong> ${md(`${e.title[l]}, ${e.org} (${e.dates[l]})`)}</p>
  <p><strong>${md(t.interests)}</strong> ${md(interests.map((i) => i[l]).join(', '))}</p>
</body>
</html>`;
}

const tmp = mkdtempSync(join(tmpdir(), 'cv-'));
let failed = false;
try {
  for (const l of ['fr', 'en']) {
    const src = join(tmp, `cv-${l}.html`);
    const out = join(root, 'public', T[l].out);
    writeFileSync(src, html(l));
    // Profil temporaire : n'interfère pas avec un Chrome déjà ouvert
    execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--user-data-dir=${join(tmp, 'profil')}`, `--print-to-pdf=${out}`, pathToFileURL(src).href], { stdio: 'pipe' });
    const pages = (readFileSync(out, 'latin1').match(/\/Type\s*\/Page\b/g) ?? []).length;
    console.log(`${pages === 1 ? 'OK ' : 'ERREUR'} public${T[l].out} : ${pages} page${pages > 1 ? 's' : ''}`);
    if (pages !== 1) failed = true;
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
if (failed) {
  console.error('Un CV dépasse une page : raccourcir le texte dans src/data.ts (ne pas toucher à la police ni aux marges).');
  process.exit(1);
}

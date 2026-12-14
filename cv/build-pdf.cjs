#!/usr/bin/env node
/*
 * Builds the designed one-page CV the site serves, from cv/cv-data.cjs.
 *
 *   node cv/build-pdf.cjs            → both languages
 *   node cv/build-pdf.cjs en         → one language
 *
 * Writes public/assets/Aymen_Jallouli_CV_{EN,FR}.pdf, and keeps the HTML in cv/out/
 * so the layout can be checked in a browser. Fails if a CV spills onto a second page.
 *
 * This is the version for people: photo and sidebar. Contact addresses are
 * written out in full (and still clickable), so they survive printing. The text is
 * still real, selectable text, and the main column comes first in the HTML so it
 * reads in order when extracted. Job forms get the plain ATS .docx instead
 * (Documents/job-hunt/job-hunt/scripts/build_cv.js, same content).
 *
 * Colour and type are the portfolio's own: ink #0e1116, one red accent #d7261e
 * used sparingly, a warm neutral for the sidebar, Archivo.
 */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');
const { CV, MISSING } = require('./cv-data.cjs');

const ROOT = path.resolve(__dirname, '..');
const OUT_HTML = path.join(__dirname, 'out');
const OUT_PDF = path.join(ROOT, 'public', 'assets');
const PHOTO = path.join(__dirname, 'photo.jpg');

const CHROME = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && fs.existsSync(p));

/* French typography: a no-break space before : ; ! ? » and after «, so a line never
   starts with a colon or splits a quote. Switched on per render. */
let FRENCH = false;
const esc = (s) => {
  let t = String(s);
  if (FRENCH) t = t.replace(/ ([:;!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
  return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
};

/* Small line icons for the contact block (24px grid, drawn with currentColor). */
const ICON = {
  mail: '<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>',
  whatsapp: '<path d="M4 20l1.2-4.1A8.3 8.3 0 1 1 8.3 19z"/><path d="M9 8.6c0 3.4 3 6.3 6.3 6.3l.6-1.6-2-1-.9.9a5 5 0 0 1-2.2-2.2l.9-.9-1-2z"/>',
  pin: '<path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.6 2.6 14.4 0 17M12 3.5c-2.6 2.6-2.6 14.4 0 17"/>',
  linkedin: '<rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M8 10.5V16M8 7.6v.1M11.5 16v-3.2a2.3 2.3 0 0 1 4.6 0V16M11.5 10.5V16"/>',
  github: '<path d="M9 19c-4 1.3-4-2-5.5-2.5M14.5 21v-3.2a2.8 2.8 0 0 0-.8-2.2c2.6-.3 5.3-1.3 5.3-5.8a4.5 4.5 0 0 0-1.2-3.1 4.2 4.2 0 0 0-.1-3.1s-1-.3-3.2 1.2a11 11 0 0 0-5.8 0C6.5 3.3 5.5 3.6 5.5 3.6a4.2 4.2 0 0 0-.1 3.1 4.5 4.5 0 0 0-1.2 3.1c0 4.5 2.7 5.5 5.3 5.8a2.8 2.8 0 0 0-.8 2.2V21"/>',
};
const icon = (k) =>
  `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</g></svg>`;

/** A name that may be a link: `{ lead, url, text }` or a plain string. */
const linked = (n) => {
  if (typeof n === 'string') return esc(n);
  const lead = n.url
    ? `<a class="lk" href="${esc(n.url)}">${esc(n.lead)}<span class="arr">↗</span></a>`
    : `<span class="lead">${esc(n.lead)}</span>`;
  return lead + esc(n.text || '');
};

/** An address as plain text. It may only break before its last part, never at a hyphen. */
const address = (t) => {
  const at = t.lastIndexOf('/') + 1;
  const part = (x) => `<span class="nb">${esc(x)}</span>`;
  return at ? `${part(t.slice(0, at))}<wbr>${part(t.slice(at))}` : part(t);
};

const ul = (items) => `<ul>${items.map((b) => `<li>${linked(b)}</li>`).join('')}</ul>`;

function render(lang) {
  FRENCH = lang === 'fr';
  const c = CV[lang];
  const h = c.headings;
  const photo = `data:image/jpeg;base64,${fs.readFileSync(PHOTO).toString('base64')}`;
  const linkIcon = { Portfolio: 'globe', LinkedIn: 'linkedin', GitHub: 'github' };

  const contact = `
    <ul class="contact">
      <li>${icon('mail')}<a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>
      <li>${icon('whatsapp')}<a href="${esc(c.whatsapp)}">WhatsApp ${esc(c.phone)}</a></li>
      <li>${icon('pin')}<span>${esc(c.location)}</span></li>
      ${c.links.map((l) => `<li>${icon(linkIcon[l.label])}<a href="${esc(l.url)}">${address(l.text)}</a></li>`).join('')}
    </ul>`;

  // The first group (AI) gets one line per skill; the others sit two to a row.
  const skills = c.keySkills
    .map(([k, items], i) => `<div class="skill${i ? '' : ' lead-skill'}"><h4>${esc(k)}</h4><ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`)
    .join('');

  const ed = c.education;
  const education = `
    <div class="edu">
      <p class="strong">${esc(ed.degree)}</p>
      <p>${esc(ed.school)}</p>
      <p class="muted">${esc(ed.dates)}</p>
      ${ed.grade ? `<p class="strong">${esc(ed.grade)}</p>` : ''}
      ${ed.bullets.map((b) => `<p class="note">${esc(b)}</p>`).join('')}
    </div>`;

  const certs = `<ul class="certs">${c.certifications
    .map(([n, issuer, d, url]) => `<li class="row"><span>${linked({ lead: n, url })} <span class="muted">· ${esc(issuer)}</span></span><span class="dates">${esc(d)}</span></li>`)
    .join('')}</ul>`;

  const langs = c.languages
    .map(([l, lvl]) => `<div class="lang"><span class="strong">${esc(l)}</span><span class="muted">${esc(lvl)}</span></div>`)
    .join('');

  const references = c.references
    .map((r) => `<div class="ref"><p>${linked({ lead: r.name, url: r.url })}</p><p class="muted">${esc(r.title)}</p></div>`)
    .join('');

  const experience = c.experience
    .map(
      (e) => `
      <article class="job">
        <header class="row">
          <h3>${esc(e.title)}</h3>
          ${e.dates ? `<span class="dates">${esc(e.dates)}</span>` : ''}
        </header>
        <p class="place">${e.product ? `${linked(e.product)} · ` : ''}<span class="org">${esc(e.org)}</span> · ${esc(e.place)}</p>
        ${ul(e.bullets)}
        <p class="stack"><b>${esc(h.stack)}${FRENCH ? '\u00a0' : ''}:</b> ${esc(e.stack)}</p>
      </article>`
    )
    .join('');

  const projects = c.projects
    .map(
      (p) => `
      <article class="proj">
        <header class="row">
          <h3>${linked(p.name)} <span class="tag">${esc(p.tag)}</span></h3>
          <span class="dates">${esc(p.dates)}</span>
        </header>
        <p>${esc(p.text)}</p>
      </article>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<title>${esc(c.name)} — ${esc(c.title)}</title>
<meta name="author" content="${esc(c.name)}">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&display=block" rel="stylesheet">
<style>
  @page { size: A4; margin: 0; }
  :root {
    --ink: #0e1116; --body: #2a2e35; --muted: #626874; --rule: #dedbd3;
    --side: #f3f1ec; --side-rule: #e2ded5; --accent: #d7261e;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { font-family: 'Archivo', 'Segoe UI', Arial, sans-serif; color: var(--body); font-size: 8.2pt; line-height: 1.34; }
  a { color: inherit; text-decoration: none; }
  ul { list-style: none; }

  .page { width: 210mm; height: 297mm; display: grid; grid-template-columns: 64mm 1fr; overflow: hidden; }
  main { grid-column: 2; grid-row: 1; padding: 10mm 11mm 7mm 9mm; overflow: hidden; }
  aside { overflow: hidden; grid-column: 1; grid-row: 1; background: var(--side); padding: 11mm 7.5mm 8mm 9mm; border-right: 0.6pt solid var(--side-rule); }

  /* ---------- sidebar ---------- */
  .photo { width: 32mm; height: 32mm; border-radius: 50%; overflow: hidden; margin-bottom: 5.5mm; box-shadow: 0 0 0 2.2pt #fff, 0 0 0 2.9pt var(--side-rule); }
  .photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
  aside section { margin-bottom: 5mm; }
  aside section:last-child { margin-bottom: 0; }
  aside h2 { font-size: 7.6pt; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink); margin-bottom: 2.2mm; display: flex; align-items: center; gap: 5pt; }
  aside h2::before { content: ''; width: 9pt; height: 1.6pt; background: var(--accent); }
  .contact li { display: flex; align-items: flex-start; gap: 6pt; padding-left: 0; margin-bottom: 2.6pt; font-size: 8pt; line-height: 1.25; color: var(--ink); }
  .nb { white-space: nowrap; }
  .ic { width: 9.5pt; height: 9.5pt; flex: none; color: var(--accent); }
  .skill { padding: 3.6pt 0 4pt; border-top: 0.6pt solid var(--side-rule); }
  .skill h4 { font-size: 7.6pt; font-weight: 600; color: var(--muted); margin-bottom: 2pt; }
  .skill ul { display: grid; grid-template-columns: 1fr 1fr; column-gap: 6pt; row-gap: 1.2pt; }
  .skill li { padding-left: 0; margin: 0; font-size: 8.3pt; font-weight: 500; line-height: 1.3; color: var(--ink); white-space: nowrap; }
  .lead-skill { border-top: 0; padding-top: 0; }
  .lead-skill ul { grid-template-columns: 1fr; }
  .lead-skill li { font-weight: 600; }
  .strong { font-weight: 600; color: var(--ink); }
  .muted { color: var(--muted); }
  .edu p, .cert p { font-size: 7.9pt; line-height: 1.33; }
  .edu .note { margin-top: 1.6pt; color: var(--body); }
  .cert { margin-bottom: 2.6pt; }
  .lang { display: flex; justify-content: space-between; gap: 6pt; font-size: 8pt; margin-bottom: 1.4pt; }

  /* ---------- main ---------- */
  .name { font-size: 27pt; font-weight: 800; color: var(--ink); line-height: 1; letter-spacing: -0.015em; }
  .title { font-size: 12pt; font-weight: 600; color: var(--accent); margin: 2.4mm 0 3.4mm; }
  .summary { font-size: 8.6pt; color: var(--body); line-height: 1.45; }
  .avail { margin-top: 1.6mm; font-size: 8.8pt; font-weight: 700; color: var(--ink); padding-bottom: 3mm; border-bottom: 0.8pt solid var(--ink); }
  main section { margin-top: 3.2mm; }
  main h2 { font-size: 8.4pt; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink); margin-bottom: 1.9mm; display: flex; align-items: center; gap: 6pt; }
  main h2::after { content: ''; flex: 1; height: 0.6pt; background: var(--rule); }

  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 10pt; }
  h3 { font-size: 9.7pt; font-weight: 700; color: var(--ink); }
  .dates { font-size: 8pt; font-weight: 600; color: var(--muted); white-space: nowrap; }
  .place { font-size: 8.1pt; color: var(--muted); margin-bottom: 0.9mm; }
  .place .org { font-weight: 600; color: var(--ink); }
  .stack { margin-top: 1.6pt; font-size: 7.8pt; line-height: 1.32; color: var(--muted); }
  .stack b { font-weight: 700; color: var(--ink); }
  .job { margin-bottom: 2.4mm; }
  li { position: relative; padding-left: 9pt; margin-bottom: 1.4pt; }
  main li::before { content: ''; position: absolute; left: 1.5pt; top: 0.56em; width: 3pt; height: 3pt; border-radius: 50%; background: var(--accent); }

  .lk { color: var(--ink); font-weight: 600; text-decoration: underline; text-decoration-color: rgba(215, 38, 30, 0.45); text-decoration-thickness: 0.7pt; text-underline-offset: 1.6pt; }
  .arr { font-size: 0.78em; color: var(--accent); margin-left: 1.2pt; text-decoration: none; display: inline-block; }
  .lead { font-weight: 600; color: var(--ink); }
  h3 .lk { font-weight: 700; }
  .refs { display: grid; grid-template-columns: 1fr 1fr; gap: 8pt; }

  .proj { margin-bottom: 1.7mm; }
  .proj .tag { font-size: 7.8pt; font-weight: 500; color: var(--muted); margin-left: 3pt; }
  .proj p { margin-top: 0.6pt; }
  .certs li { margin-bottom: 1.8pt; }
</style>
</head>
<body>
  <script>
    // Flags a sidebar or main column that runs past the page; build-pdf reads the title.
    addEventListener('load', () => document.fonts.ready.then(() => {
      const over = [...document.querySelectorAll('main, aside')].some((el) => el.scrollHeight > el.clientHeight + 1);
      if (over) document.title = 'OVERFLOW';
    }));
  </script>
  <div class="page">
    <main>
      <h1 class="name">${esc(c.name)}</h1>
      <p class="title">${esc(c.title)}</p>
      <p class="summary">${esc(c.summary)}</p>
      <p class="avail">${esc(c.availability)}</p>
      <section><h2>${esc(h.experience)}</h2>${experience}</section>
      <section><h2>${esc(h.projects)}</h2>${projects}</section>
      <section><h2>${esc(h.certifications)}</h2>${certs}</section>
      <section><h2>${esc(h.references)}</h2><div class="refs">${references}</div></section>
    </main>
    <aside>
      <div class="photo"><img src="${photo}" alt="${esc(c.name)}"></div>
      <section><h2>${esc(h.contact)}</h2>${contact}</section>
      <section><h2>${esc(h.skills)}</h2>${skills}</section>
      <section><h2>${esc(h.education)}</h2>${education}</section>
      <section><h2>${esc(h.languages)}</h2>${langs}</section>
    </aside>
  </div>
</body>
</html>`;
}

if (!CHROME) {
  console.error('No Chrome or Edge found. Set CHROME_PATH.');
  process.exit(1);
}

fs.mkdirSync(OUT_HTML, { recursive: true });
const langs = process.argv[2] ? [process.argv[2]] : ['en', 'fr'];
let failed = false;

for (const lang of langs) {
  const html = path.join(OUT_HTML, `cv-${lang}.html`);
  const pdf = path.join(OUT_PDF, `Aymen_Jallouli_CV_${lang.toUpperCase()}.pdf`);
  fs.writeFileSync(html, render(lang));
  execFileSync(
    CHROME,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-pdf-header-footer',
      '--virtual-time-budget=8000',
      `--print-to-pdf=${pdf}`,
      pathToFileURL(html).href,
    ],
    { stdio: 'ignore' }
  );
  const dom = execFileSync(
    CHROME,
    ['--headless=new', '--disable-gpu', '--virtual-time-budget=8000', '--window-size=794,1123', '--dump-dom', pathToFileURL(html).href],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
  );
  if (dom.includes('<title>OVERFLOW</title>')) {
    console.error(`${lang}: a column runs past the bottom of the page`);
    failed = true;
  }
  const pages = (fs.readFileSync(pdf, 'latin1').match(/\/Type\s*\/Page(?!s)/g) || []).length;
  console.log(`wrote ${path.relative(ROOT, pdf)} (${pages} page${pages === 1 ? '' : 's'})`);
  if (pages !== 1) failed = true;
}

if (MISSING.length) console.warn(`Not known yet, so left off the CV:\n  - ${MISSING.join('\n  - ')}`);

if (failed) {
  console.error('A CV runs past one page: shorten cv/cv-data.cjs.');
  process.exit(1);
}

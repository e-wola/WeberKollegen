import fs from 'node:fs';
import crypto from 'node:crypto';
import { STATIONS, CLAUSES, STAGES, FAQ } from './src/content.mjs';
import { DETAIL, FAQ_KONTAKT } from './src/detail.mjs';

const C = { name: 'Weber & Kollegen Arbeitsrecht', legal: 'Weber & Kollegen Arbeitsrecht Partnerschaft mbB', street: 'Otto-Wagner-Straße 8', zip: '82110', city: 'Germering',
  phone: '174 73905126', tel: '17473905126', email: 'info@weber-kollegen-arbeitsrecht.de', url: 'https://www.weber-kollegen-arbeitsrecht.de', staging: true };
const tel = `tel:${C.tel}`;
const has = (f) => fs.existsSync(`site/${f}`);
const ver = (f) => (has(f) ? crypto.createHash('md5').update(fs.readFileSync(`site/${f}`)).digest('hex').slice(0, 8) : '0');

const P = {
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', out: '<path d="M7 17 17 7M9 7h8v8"/>', menu: '<path d="M4 8h16M4 16h16"/>',
  file: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  pen: '<path d="M4 20h4L20 8a2.8 2.8 0 0 0-4-4L4 16v4ZM14 6l4 4"/>', pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>'
};
const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const pic = (n, alt, sizes = '100vw') => has(`img/${n}-1400.webp`)
  ? `<img src="/img/${n}-1400.webp" srcset="/img/${n}-800.webp 800w, /img/${n}-1400.webp 1400w" sizes="${sizes}" width="1400" height="933" alt="${alt}" loading="lazy">` : '';
const logo = (v) => `<span class="logo"><img src="/img/mark-${v}.png" alt="" width="43" height="24"><span>Weber &amp; Kollegen</span></span>`;
const both = (an, ag, tag = 'span', cls = '') => `<${tag} class="an ${cls}">${an}</${tag}><${tag} class="ag ${cls}">${ag}</${tag}>`;
const switcher = (cls = '') => `<div class="switch ${cls}" role="group" aria-label="Ihre Rolle"><button type="button" data-side="an" aria-pressed="true">Arbeitnehmer</button><button type="button" data-side="ag" aria-pressed="false">Arbeitgeber</button></div>`;

const NAV = [['/#top', 'Start', 'top'], ['/leistungen/', 'Leistungen', 'leistungen'], ['/#schreiben', 'Ihr Schreiben', 'schreiben'], ['/#ablauf', 'Ablauf', 'ablauf'], ['/#kanzlei', 'Kanzlei', 'kanzlei'], ['/kontakt/', 'Kontakt', 'kontakt']];
const header = (cur) => `<a class="skip" href="#main">Zum Inhalt</a>
<header class="hd"><div class="wrap hd-in">
<a class="brand" href="/" aria-label="${C.name}, Startseite">${logo('dunkel')}</a>
<nav id="nav" aria-label="Hauptnavigation"><ul>${NAV.map(([h, t, k], i) => `<li><a href="${h}" data-sec="${k}"${(cur === '/' && !i) ? ' class="on"' : ''}${h === cur ? ' class="on" aria-current="page"' : ''}>${t}</a></li>`).join('')}<li class="nav-tel"><a href="${tel}">Anrufen: ${C.phone}</a></li></ul></nav>
<a class="btn btn-k hd-tel" href="${tel}">${C.phone}</a>
<button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menü öffnen">${ic('menu')}</button>
</div></header>`;

// transparent cut-out object for the header areas
const cutout = () => `<img src="/img/waage-800.webp" srcset="/img/waage-500.webp 500w, /img/waage-800.webp 800w" sizes="(max-width:900px) 72vw, 440px" width="800" height="1100" alt="Waage der Gerechtigkeit aus Bronze" fetchpriority="high">`;
const lines = (a) => a.map((l) => `<span class="ln"><span>${l}</span></span>`).join(' ');
const hero = () => `<section class="hero" id="top" aria-labelledby="h1"><div class="wrap hero-in">
<div class="hero-copy">
<h1 id="h1">${both(lines(['Gekündigt?', 'Wir klären', 'Ihre Chancen']), lines(['Personal', 'trennen ohne', 'Formfehler']))}</h1>
${both('Kanzlei für Arbeitsrecht in Germering bei München. Wir prüfen Ihr Schreiben, sichern die Klagefrist und verhandeln für Sie.', 'Kanzlei für Arbeitsrecht in Germering bei München. Wir prüfen vor der Unterschrift und gestalten Trennungen, die halten.', 'p', 'hero-p')}
<div class="hero-cta"><a class="btn btn-a" href="${tel}">Jetzt anrufen${ic('arrow')}</a><a class="btn btn-w" href="/leistungen/">Leistungen</a></div>
</div>
<div class="hero-art">${cutout()}</div>
<div class="stat rise"><p class="stat-n">21<small>Tage</small></p><ul aria-hidden="true"><li>${ic('file')}</li><li>${ic('mail')}</li><li>${ic('pen')}</li><li class="go"><a href="#schreiben" tabindex="-1">${ic('out')}</a></li></ul><p>Zeit für die Klage, gerechnet ab Zugang der Kündigung (§&nbsp;4&nbsp;KSchG).</p></div>
<div class="teaser rise"><figure><img src="/img/kanzlei-320.webp" width="320" height="213" alt="" loading="lazy"><a href="#kontakt" aria-label="Zum Anfrageformular">${ic('out')}</a></figure><div><p>Erstgespräch mit Ihren Unterlagen</p><a href="#kontakt">Termin anfragen</a></div></div>
<div class="hero-switch rise">${switcher()}</div>
<form class="frist rise" id="kc" novalidate>
<div class="frist-h"><label for="kc-d">Ihre Klagefrist</label><input type="date" id="kc-d" aria-describedby="kc-out"></div>
<div class="bars" aria-hidden="true">${Array.from({ length: 21 }, (_, i) => `<i style="--h:${34 + Math.round(i * 3.3)}%"></i>`).join('')}</div>
<div class="axis" aria-hidden="true"><span>Tag 1</span><span>Tag 7</span><span>Tag 14</span><span>Tag 21</span></div>
<p class="frist-out" id="kc-out" role="status">Zugangstag wählen und den letzten Tag sehen.</p>
</form>
</div></section>`;

const words = (t) => t.split(' ').map((w) => `<span class="w">${w}</span>`).join(' ');
const FACTS = {
  an: [['3 Wochen', 'Klagefrist gegen die Kündigung', '§ 4 KSchG'], ['3 Tage', 'Meldung bei der Agentur bei kurzer Frist', '§ 38 SGB III'], ['Original', 'Kündigung nur mit Unterschrift wirksam', '§ 623 BGB']],
  ag: [['2 Wochen', 'Frist für die fristlose Kündigung', '§ 626 BGB'], ['Anhörung', 'Ohne Betriebsrat unwirksam', '§ 102 BetrVG'], ['Original', 'Wirksam nur mit Unterschrift', '§ 623 BGB']]
};
const statement = () => `<section class="statement"><div class="wrap">
<p class="tag">Beide Seiten des Tisches</p>
${['an', 'ag'].map((k) => `<p class="lead-xl ${k}">${words(k === 'an' ? 'Ein Arbeitsvertrag ist schnell unterschrieben. Was darin steht, zählt erst, wenn es Streit gibt. Dann entscheiden Fristen, Formulierungen und ein klarer Plan.' : 'Personalentscheidungen kosten Zeit und Geld, wenn sie nicht halten. Gute Beratung beginnt vor der Unterschrift: beim Vertrag, bei der Abmahnung und vor jeder Kündigung.')}</p>`).join('')}
${['an', 'ag'].map((k) => `<ul class="facts ${k}">${FACTS[k].map(([n, t, r]) => `<li><b>${n}</b><span>${t}</span><em>${r}</em></li>`).join('')}</ul>`).join('')}
</div></section>`;

const practice = () => `<section class="practice" id="leistungen" aria-labelledby="pr-h"><div class="wrap">
<div class="sec-h"><p class="tag">Leistungen</p><h2 class="title" id="pr-h">Vom ersten Vertrag <span>bis zum Zeugnis</span></h2></div>
<div class="pr">
<ol class="pr-list">${STATIONS.map((s, i) => `<li class="row${i ? '' : ' on'}" id="${s.id}">
<h3><button type="button" aria-expanded="${i ? 'false' : 'true'}" aria-controls="b-${s.id}"><em>0${i + 1}</em><span>${s.t}</span>${ic('out')}</button></h3>
<div class="row-b" id="b-${s.id}"><div><p>${s.p}</p>${['an', 'ag'].map((k) => `<ul class="${k}">${s[k].map((x) => `<li>${x}</li>`).join('')}</ul>`).join('')}
<p class="row-links"><a class="link" href="/leistungen/#${s.id}">Mehr zu ${s.t}</a><a class="link" href="#kontakt" data-pick="${s.t}">Anfrage senden</a></p><figure class="row-img">${pic(s.img, s.alt, '92vw')}</figure></div></div></li>`).join('')}</ol>
<div class="pr-view" aria-hidden="true">${STATIONS.map((s, i) => `<figure class="${i ? '' : 'on'}">${pic(s.img, '', '(max-width:900px) 1px, 560px')}<figcaption>${s.k}</figcaption></figure>`).join('')}</div>
</div></div></section>`;

const letter = () => `<section class="letter" id="schreiben"><div class="wrap">
<div class="sec-h"><p class="tag">Ihr Schreiben</p><h2 class="title">Fünf Stellen, <span>die wir zuerst markieren</span></h2></div>
<div class="letter-in">
<div class="paper"><p class="addr">Ihr Arbeitgeber<br>Personalabteilung</p><p><b>Kündigung des Arbeitsverhältnisses</b></p><p>Sehr geehrte Damen und Herren,</p>
${CLAUSES.map((c, i) => `<p class="clause" data-c="${c.id}"><button type="button" aria-controls="n-${c.id}" aria-label="Anmerkung ${i + 1}: ${c.t}">${i + 1}</button>${c.txt}</p>`).join('\n')}</div>
<ol class="notes">${CLAUSES.map((c, i) => `<li class="note" id="n-${c.id}" data-c="${c.id}"><p class="note-h"><b>0${i + 1}</b><span>${c.t}</span><em>${c.ref}</em></p>${both(c.an, c.ag, 'p')}</li>`).join('')}</ol>
</div></div></section>`;

const course = () => `<section class="course" id="ablauf"><div class="wrap">
<div class="sec-h"><p class="tag">Ablauf und Kosten</p><h2 class="title">So läuft die Klage <span>gegen eine Kündigung</span></h2></div>
<ol class="steps">${STAGES.map((s, i) => `<li class="step"><b>0${i + 1}</b><p class="when">${s.w}</p><h3>${s.t}</h3><p>${s.p}</p></li>`).join('')}</ol>
<div class="cost">
<div><p class="big-ref">§&nbsp;12a</p><h3>Wer zahlt den Anwalt?</h3><p>Vor dem Arbeitsgericht trägt in erster Instanz jede Seite ihre Anwaltskosten selbst, unabhängig vom Ausgang (§ 12a ArbGG). Die Vergütung richtet sich nach dem Rechtsanwaltsvergütungsgesetz oder einer schriftlichen Vereinbarung.</p></div>
<form class="abf" id="ab" novalidate><h3>Abfindung als Rechengröße</h3>
<label><span>Jahre im Betrieb</span><input type="number" id="ab-j" min="0" max="50" step="0.5" inputmode="decimal" value="6"></label>
<label><span>Bruttogehalt im Monat (€)</span><input type="number" id="ab-g" min="0" step="100" inputmode="numeric" value="3800"></label>
<p class="abf-out" role="status"><b id="ab-n">11.400 €</b><span>0,5 Monatsgehälter je Jahr. Kein Anspruch, nur eine Orientierung für Verhandlungen.</span></p></form>
</div></div></section>`;

const firm = () => `<section class="firm" id="kanzlei"><div class="wrap">
<div class="sec-h"><p class="tag">Die Kanzlei</p><h2 class="title">Eine Partnerschaft, <span>ein Rechtsgebiet</span></h2></div>
<div class="firm-stage"><figure>${pic('kanzlei', 'Beratungsgespräch am Holztisch in einer Kanzlei', '(max-width:1200px) 100vw, 1200px')}</figure>
<ul class="glass">${[['Klartext', 'Eine verständliche Einschätzung im ersten Gespräch, mit Chancen, Risiken und Kosten.'], ['Augenmaß', 'Verhandeln, wo es sinnvoll ist. Klagen, wo es nötig ist.'], ['Eine Seite', 'In derselben Angelegenheit vertreten wir immer nur eine Partei.']].map(([t, p]) => `<li><h3>${t}</h3><p>${p}</p></li>`).join('')}</ul></div>
<p class="firm-p">Weber &amp; Kollegen ist eine Partnerschaft in Germering, die sich auf das Arbeitsrecht konzentriert. Wir vertreten Beschäftigte, Führungskräfte, Betriebe und Betriebsräte aus Germering, dem Landkreis Fürstenfeldbruck und dem Münchner Westen.</p>
</div></section>`;

const faq = () => `<section class="faq" id="faq"><div class="wrap faq-in"><div class="sec-h"><p class="tag">FAQ</p><h2 class="title">Kurz <span>beantwortet</span></h2></div>
<div>${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;

const TOPICS = ['Kündigung', 'Aufhebungsvertrag', 'Abmahnung', 'Arbeitsvertrag', 'Arbeitszeugnis', 'Betriebsrat', 'Etwas anderes'];
const enquiry = () => `<form id="kf" class="panel" action="/danke/" method="post" novalidate>
${switcher('switch-form')}<input type="hidden" name="rolle" value="Arbeitnehmer">
<fieldset class="chips"><legend>Worum geht es?</legend>${TOPICS.map((t, i) => `<label><input type="radio" name="thema" value="${t}" ${i ? '' : 'checked'}><span>${t}</span></label>`).join('')}</fieldset>
<div class="two"><label><span>Name *</span><input name="name" autocomplete="name" required></label><label><span>Telefon *</span><input name="telefon" type="tel" autocomplete="tel" required></label></div>
<label><span>E-Mail</span><input name="email" type="email" autocomplete="email"></label>
<label><span>Kurz zur Sache</span><textarea name="nachricht" rows="3"></textarea></label>
<label class="chk"><input type="checkbox" name="consent" required><span>Ich habe die <a href="/datenschutz/">Datenschutzhinweise</a> gelesen und bin mit der Verarbeitung zur Bearbeitung meiner Anfrage einverstanden.</span></label>
<input class="hp" tabindex="-1" autocomplete="off" name="website" aria-hidden="true">
<button class="btn btn-a" type="submit">Anfrage senden${ic('arrow')}</button>
<p class="err" id="kf-err" role="alert" hidden></p>
</form>`;

const contact = () => `<section class="contact" id="kontakt"><div class="wrap contact-in">
<div><p class="tag">Kontakt</p><h2 class="title">${both('Bringen Sie Ihr <span>Schreiben mit</span>', 'Sprechen wir, <span>bevor Sie handeln</span>')}</h2>
<ul class="ways">${[['phone', 'Telefon', C.phone, tel], ['mail', 'E-Mail', C.email, `mailto:${C.email}`], ['pin', 'Kanzlei', `${C.street}, ${C.zip} ${C.city}`, `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${C.street}, ${C.zip} ${C.city}`)}`]].map(([i, l, v, h]) => `<li><a href="${h}">${ic(i)}<span><small>${l}</small>${v}</span></a></li>`).join('')}</ul></div>
${enquiry()}</div></section>`;

const footer = () => `<footer class="ft"><div class="wrap">
<div class="ft-in"><div>${logo('hell')}<p>${C.legal}<br>${C.street}, ${C.zip} ${C.city}</p></div>
<div><h2>Leistungen</h2><ul>${STATIONS.map((s) => `<li><a href="/leistungen/#${s.id}">${s.t}</a></li>`).join('')}</ul></div>
<div><h2>Kontakt</h2><ul><li><a href="${tel}">${C.phone}</a></li><li><a href="mailto:${C.email}">${C.email}</a></li></ul></div>
<div><h2>Rechtliches</h2><ul><li><a href="/impressum/">Impressum</a></li><li><a href="/datenschutz/">Datenschutz</a></li></ul></div></div>
<p class="ft-word" aria-hidden="true">Arbeitsrecht</p></div></footer>`;

// ---------- sub pages ----------
const servicesArt = () => `<div class="art art-cut">${cutout()}</div>`;
const photoArt = () => `<figure class="art art-photo">${pic('kanzlei', 'Beratungsgespräch am Holztisch in einer Kanzlei', '(max-width:900px) 92vw, 480px').replace('loading="lazy"', 'fetchpriority="high"')}<figcaption>Erstgespräch mit Ihren Unterlagen</figcaption></figure>`;
const phero = (cls, tag, h1, intro, extra, image) => `<section class="phero ${cls}"><div class="wrap phero-in"><div class="phero-copy">
<p class="tag">${tag}</p><h1>${h1}</h1>${intro}${extra}</div>${image}</div></section>`;
const qa = (list) => list.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');

const servicesPage = () => phero('phero-l', 'Leistungen im Arbeitsrecht',
  lines(['Worum geht', 'es bei Ihnen?']),
  both('Vom Vertrag bis zum Zeugnis: Hier finden Sie, worum es in Ihrer Lage geht, was jetzt wichtig ist und wie wir ansetzen.', 'Vom Vertrag bis zur Trennung: Hier finden Sie, worauf es für Betriebe ankommt, was vorab zu klären ist und wie wir ansetzen.', 'p', 'hero-p'),
  switcher('switch-phero'), servicesArt()) +
`<ol class="jump wrap">${STATIONS.map((s, i) => `<li><a href="#${s.id}"><em>0${i + 1}</em><span>${s.t}</span></a></li>`).join('')}</ol>
<section class="chapters"><div class="wrap chapters-in">
<nav class="idx" aria-label="Leistungen auf dieser Seite"><ol>${STATIONS.map((s, i) => `<li><a href="#${s.id}"${i ? '' : ' class="on"'}><em>0${i + 1}</em>${s.t}</a></li>`).join('')}</ol>
<a class="btn btn-k" href="${tel}">${C.phone}</a></nav>
<div>${STATIONS.map((s, i) => { const d = DETAIL[s.id]; return `<article class="chap" id="${s.id}" aria-labelledby="h-${s.id}">
<header class="chap-h"><p class="chap-n" aria-hidden="true">0${i + 1}</p><div><p class="tag">${s.k}</p><h2 id="h-${s.id}">${s.t}</h2></div></header>
<p class="chap-lead">${d.lead}</p>
<figure class="chap-img">${pic(s.img, s.alt, '(max-width:1024px) 92vw, 900px')}</figure>
<div class="chap-cols">
<div><h3>Darum geht es</h3>${['an', 'ag'].map((k) => `<ul class="dash ${k}">${s[k].map((x) => `<li>${x}</li>`).join('')}</ul>`).join('')}</div>
<div class="now"><h3>Jetzt wichtig</h3>${['an', 'ag'].map((k) => `<ol class="${k}">${d[k].map((x) => `<li>${x}</li>`).join('')}</ol>`).join('')}
<a class="btn btn-a" href="/kontakt/?anliegen=${encodeURIComponent(s.t)}" data-rolle-link>Anfrage zu ${s.t}${ic('arrow')}</a></div></div>
<div class="chap-faq">${qa(d.faq)}</div></article>`; }).join('')}</div>
</div></section>
<section class="band"><div class="wrap band-in"><h2 class="title">Nicht sicher, <span>was zutrifft?</span></h2><p>Schildern Sie kurz, was passiert ist. Wir ordnen ein, welche Frage sich stellt und ob eine Frist läuft.</p>
<div class="hero-cta"><a class="btn btn-a" href="${tel}">Jetzt anrufen${ic('arrow')}</a><a class="btn btn-w" href="/kontakt/">Zum Kontakt</a></div></div></section>`;

const NEXT = [['Anfrage', 'Sie rufen an oder schreiben uns, mit dem Thema und dem Tag, an dem etwas zugegangen ist.'], ['Rückmeldung', 'Wir melden uns, klären die Fristen und prüfen, ob wir die Sache übernehmen können.'], ['Erstgespräch', 'Sie erhalten eine Einschätzung mit Chancen, Risiken und Kosten. Dann entscheiden Sie.']];
const BRING = { an: ['Das Kündigungsschreiben oder die Abmahnung', 'Umschlag oder Notiz zum Zugangstag', 'Arbeitsvertrag mit Nachträgen', 'Die letzten Gehaltsabrechnungen'], ag: ['Arbeitsvertrag mit Nachträgen', 'Frühere Abmahnungen und Gesprächsnotizen', 'Angaben zum Betriebsrat', 'Eintrittsdatum und Sozialdaten'] };
const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${C.street}, ${C.zip} ${C.city}`)}`;

const contactPage = () => phero('phero-k', 'Kontakt', lines(['Erzählen Sie', 'uns, was', 'passiert ist']),
  '<p class="hero-p">Bei laufender Frist ist der Anruf der schnellste Weg. Alles andere klären wir auch schriftlich.</p>',
  `<a class="giant" href="${tel}"><small>Telefon</small>${C.phone}</a>`, photoArt()) +
`<section class="contact write" id="anfrage"><div class="wrap contact-in">
<div><p class="tag">Schriftlich</p><h2 class="title">So geht es <span>nach Ihrer Anfrage weiter</span></h2>
<ol class="next">${NEXT.map(([t, p], i) => `<li><b>0${i + 1}</b><div><h3>${t}</h3><p>${p}</p></div></li>`).join('')}</ol>
<h3 class="bring-h">Halten Sie bereit</h3>${['an', 'ag'].map((k) => `<ul class="dash ${k}">${BRING[k].map((x) => `<li>${x}</li>`).join('')}</ul>`).join('')}</div>
${enquiry()}</div></section>
<section class="place"><div class="wrap">
<p class="tag">Die Kanzlei</p><p class="place-word">Germering</p>
<div class="place-in"><div><h2>Anschrift</h2><p>${C.legal}<br>${C.street}<br>${C.zip} ${C.city}</p><a class="link" href="${maps}" target="_blank" rel="noopener">Route in Google Maps öffnen</a></div>
<div><h2>Erreichbar</h2><p><a href="${tel}">${C.phone}</a><br><a href="mailto:${C.email}">${C.email}</a></p></div>
<div><h2>Region</h2><p>Germering, der Landkreis Fürstenfeldbruck und der Münchner Westen.</p></div></div>
</div></section>
<section class="faq"><div class="wrap faq-in"><div class="sec-h"><p class="tag">FAQ</p><h2 class="title">Vor dem <span>ersten Anruf</span></h2></div><div>${qa(FAQ_KONTAKT)}</div></div></section>`;

const simple = (tag, title, body) => phero('phero-s', tag, lines([title]), '', '', '') + `<section class="text"><div class="wrap"><div class="prose">${body}</div></div></section>`;

const page = (p) => {
  const ld = [{ '@context': 'https://schema.org', '@type': 'LegalService', name: C.legal, url: C.url + '/', telephone: C.phone, areaServed: ['Germering', 'Fürstenfeldbruck', 'München'],
    address: { '@type': 'PostalAddress', streetAddress: C.street, postalCode: C.zip, addressLocality: C.city, addressCountry: 'DE' }, knowsAbout: STATIONS.map((s) => s.t) }];
  if (p.faq) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title><meta name="description" content="${p.desc}">
${C.staging || p.noindex ? '<meta name="robots" content="noindex, nofollow">' : ''}
${p.file ? '' : `<link rel="canonical" href="${C.url}${p.path}">`}<meta property="og:title" content="${p.title}"><meta property="og:description" content="${p.desc}"><meta property="og:type" content="website"><meta property="og:locale" content="de_DE">
<meta property="og:image" content="${C.url}/img/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#e9e8e6">${has('favicon.png') ? '<link rel="icon" href="/favicon.png">' : ''}
${p.art ? '<link rel="preload" as="image" href="/img/waage-500.webp" imagesrcset="/img/waage-500.webp 500w, /img/waage-800.webp 800w" imagesizes="(max-width:900px) 72vw, 440px" fetchpriority="high">' : ''}
<link rel="preconnect" href="https://api.fontshare.com">
<link rel="preconnect" href="https://cdn.fontshare.com" crossorigin>
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=switzer@1&display=swap" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=switzer@1&display=swap"></noscript>
<link rel="stylesheet" href="/css/main.css?v=${ver('css/main.css')}">
<script type="application/ld+json">${JSON.stringify(ld)}</script></head>
<body data-view="an">${header(p.path)}<main id="main">${p.body}</main>${footer()}
<script src="/vendor/gsap.min.js" defer></script><script src="/vendor/ScrollTrigger.min.js" defer></script><script src="/js/main.js?v=${ver('js/main.js')}" defer></script>
</body></html>`;
};

const pages = [
  { path: '/', art: true, title: 'Anwalt Arbeitsrecht Germering | Weber & Kollegen', desc: 'Kanzlei für Arbeitsrecht in Germering bei München: Kündigung, Aufhebungsvertrag, Abmahnung und Zeugnis. Für Arbeitnehmer und Arbeitgeber.', faq: FAQ,
    body: hero() + statement() + practice() + letter() + course() + firm() + faq() + contact() },
  { path: '/leistungen/', art: true, title: 'Leistungen Arbeitsrecht Germering | Weber & Kollegen', desc: 'Arbeitsvertrag, Abmahnung, Kündigung, Aufhebungsvertrag, Zeugnis und Betriebsrat: was jetzt wichtig ist, für Beschäftigte und Betriebe.', faq: Object.values(DETAIL).flatMap((d) => d.faq), body: servicesPage() },
  { path: '/kontakt/', title: 'Kontakt | Anwalt Arbeitsrecht Germering', desc: 'Weber & Kollegen in Germering erreichen: Telefon, E-Mail, Adresse und vertrauliche Anfrage zu Kündigung, Vertrag oder Zeugnis.', faq: FAQ_KONTAKT, body: contactPage() },
  { path: '/danke/', noindex: true, title: 'Anfrage | Weber & Kollegen', desc: 'So erreichen Sie Weber & Kollegen.', body: simple('Anfrage', 'Bitte rufen Sie an', `<p>Das Online-Formular ist noch nicht freigeschaltet, Ihre Angaben wurden nicht übermittelt. Sie erreichen uns unter <a href="${tel}">${C.phone}</a> oder <a href="mailto:${C.email}">${C.email}</a>.</p><p><a class="btn btn-k" href="/">Zur Startseite</a></p>`) },
  { path: '/impressum/', noindex: true, title: 'Impressum | Weber & Kollegen', desc: 'Anbieterkennzeichnung der Weber & Kollegen Arbeitsrecht Partnerschaft mbB in Germering.', body: simple('Rechtliches', 'Impressum', `<h2>Angaben gemäß § 5 DDG</h2><p>${C.legal}<br>${C.street}<br>${C.zip} ${C.city}</p><h2>Kontakt</h2><p>Telefon: ${C.phone}<br>E-Mail: ${C.email}</p><h2>Berufsbezeichnung</h2><p>Rechtsanwältinnen und Rechtsanwälte (Bundesrepublik Deutschland)</p>`) },
  { path: '/datenschutz/', noindex: true, title: 'Datenschutz | Weber & Kollegen', desc: 'Datenschutzhinweise von Weber & Kollegen: Formular, Rechner, Schrift und Ihre Rechte.', body: simple('Rechtliches', 'Datenschutz', `<h2>Verantwortlich</h2><p>${C.legal}, ${C.street}, ${C.zip} ${C.city}, ${C.email}</p><h2>Server-Logdateien</h2><p>Beim Aufruf werden technisch notwendige Daten kurzzeitig verarbeitet (Art. 6 Abs. 1 lit. f DSGVO).</p><h2>Anfrageformular</h2><p>Ihre Angaben werden nur zur Bearbeitung der Anfrage verarbeitet (Art. 6 Abs. 1 lit. a und b DSGVO), unterliegen der anwaltlichen Verschwiegenheit und werden gelöscht, sobald sie nicht mehr erforderlich sind.</p><h2>Rechner</h2><p>Fristen- und Abfindungsrechner laufen ausschließlich in Ihrem Browser. Es wird nichts übertragen.</p><h2>Cookies und Tracking</h2><p>Keine Tracking-Cookies. Die Schrift wird von Fontshare (Indian Type Foundry) geladen. Dabei wird Ihre IP-Adresse an deren Server übertragen (Art. 6 Abs. 1 lit. f DSGVO).</p><h2>Ihre Rechte</h2><p>Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch und Beschwerde bei einer Aufsichtsbehörde.</p>`) },
  { path: '/404.html', file: true, noindex: true, title: 'Seite nicht gefunden', desc: 'Diese Seite gibt es nicht.', body: simple('Fehler 404', 'Nicht gefunden', `<p>Diese Seite gibt es nicht.</p><p><a class="btn btn-k" href="/">Zur Startseite</a></p>`) }
];
for (const p of pages) { if (p.file) { fs.writeFileSync(`site${p.path}`, page(p)); continue; } const dir = `site${p.path}`; fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(`${dir}index.html`, page(p)); }
fs.writeFileSync('site/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => !p.noindex).map((p) => `<url><loc>${C.url}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync('site/robots.txt', C.staging ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${C.url}/sitemap.xml\n`);
console.log(`built ${pages.length} pages`);

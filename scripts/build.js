// Builds every page of the site from js/data.js and scripts/site.js.
//   node scripts/build.js
// Edit the data or this script, never the generated HTML.
'use strict';
const fs = require('fs');
const path = require('path');
const { AUTHOR, esc, page, sitemap } = require('./layout.js');
const site = require('./site.js');
const { CERTS } = require('../js/data.js');

const ROOT = path.join(__dirname, '..');
const byId = new Map(CERTS.map((c) => [c.id, c]));
const written = [];

if (byId.size !== CERTS.length) throw new Error('Duplicate certification id in js/data.js');
for (const c of CERTS) {
  for (const id of [].concat(c.nextCerts, c.prevCerts, c.replacedBy || [])) {
    if (!byId.has(id)) throw new Error(`${c.id} points to unknown id ${id}`);
  }
  if (!site.levels[c.level] || !site.issuers[c.issuer]) throw new Error(`${c.id}: unknown level or issuer`);
}
for (const p of site.paths) p.steps.forEach((s) => { if (!byId.has(s[0]) || byId.get(s[0]).status === 'retired') throw new Error(`Path ${p.id}: bad step ${s[0]}`); });

function write(file, opts) {
  const full = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, page(site, { path: file, ...opts }));
  if (!opts.noindex) written.push(file);
}

const live = CERTS.filter((c) => c.status !== 'retired');
const retired = CERTS.filter((c) => c.status === 'retired');
const levelRank = (c) => Object.keys(site.levels).indexOf(c.level);
const byLevel = (a, b) => levelRank(a) - levelRank(b) || a.name.localeCompare(b.name);
const issuer = (c) => site.issuers[c.issuer].name;
const certPath = (c) => `cert/${c.id}.html`;
const sameName = (c) => c.name.toLowerCase().includes(c.code.toLowerCase());
const fullName = (c) => (sameName(c) ? c.name : `${c.code}: ${c.name}`);
const topicName = (t) => t.name || t;
const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const list = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const month = (ym) => new Date(`${ym}-15T00:00:00Z`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const n = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;

function statusText(c) {
  if (c.status === 'retired') return `<span class="tag retired">Retired${c.statusDate ? ` ${esc(lower(c.statusDate))}` : ''}</span>`;
  if (c.status === 'retiring') return `<span class="tag retiring">Retires ${esc(c.statusDate)}</span>`;
  return '';
}

function rows(certs, up, opts = {}) {
  return certs.map((c) => `<tr data-id="${c.id}" data-level="${c.level}" data-issuer="${c.issuer}" data-domains="${c.domains.join(' ')}" data-status="${c.status}" data-s="${esc([c.code, c.name, c.formerly, issuer(c), c.exam.examCode].concat(c.domains.map((d) => (site.domains[d] || {}).name)).filter(Boolean).join(' ').toLowerCase())}">${opts.compare ? `<td class="pick"><input type="checkbox" aria-label="Compare ${esc(c.code)}" value="${c.id}"></td>` : ''}<th scope="row"><a href="${up}${certPath(c)}">${esc(c.code)}</a></th><td>${sameName(c) && c.name === c.code ? '' : esc(c.name)} ${statusText(c)}</td><td class="inline">${esc(issuer(c))}</td><td class="inline end">${esc(site.levels[c.level])}</td><td data-l="Price">${esc(shortPrice(c))}</td></tr>`).join('\n');
}

function shortPrice(c) {
  if (c.status === 'retired') return '';
  const m = (c.exam.price || '').match(/^(?:US\$[\d,]+(?: to US\$[\d,]+)?)/);
  return m ? m[0] : 'See issuer';
}

function table(certs, up, opts = {}) {
  return `<div class="table-scroll"><table class="stack"${opts.id ? ` id="${opts.id}"` : ''}><thead><tr>${opts.compare ? '<th scope="col">Compare</th>' : ''}<th scope="col">Code</th><th scope="col">Certification</th><th scope="col">${site.issuerWord}</th><th scope="col">Level</th><th scope="col">Exam price</th></tr></thead><tbody>
${rows(certs, up, opts)}
</tbody></table></div>`;
}

// One page per certification
for (const c of CERTS) {
  const gone = c.status === 'retired';
  const links = (ids) => ids.map((id) => byId.get(id)).map((x) => `<li><a href="${x.id}.html">${esc(x.code)}</a>${sameName(x) && x.name === x.code ? '' : `<br><span class="meta">${esc(x.name)}</span>`}</li>`).join('');
  const e = c.exam;
  const facts = [
    [site.issuerWord, `<a href="../${site.issuerPage(c.issuer) || 'explore.html'}">${esc(issuer(c))}</a>`],
    ['Level', esc(site.levels[c.level])],
    ['Exam code', e.examCode && esc(e.examCode)],
    ['Course', e.course && esc(e.course)],
    ['Exam price', e.price && esc(e.price)],
    ['Questions', e.questions && esc(e.questions)],
    ['Time', e.duration && esc(e.duration)],
    ['Pass mark', e.pass && esc(e.pass)],
    ['Exam outline', e.outline && esc(e.outline)],
    ['Valid for', e.validity && esc(e.validity)],
    ['Previously called', c.formerly && esc(c.formerly)],
  ].filter((f) => f[1]);
  const weighted = c.topics.some((t) => t.weight);
  const replacements = (c.replacedBy || []).map((id) => byId.get(id));
  const inPaths = site.paths.filter((p) => p.steps.some((s) => s[0] === c.id));
  const has = [e.price && 'cost', (e.questions || e.duration) && 'exam format', c.topics.length && 'topics', 'requirements'].filter(Boolean);
  const title = gone
    ? `${c.code} is retired: ${replacements.length ? 'replacement and dates' : 'what to take instead'} | ${site.name}`
    : `${CERTS.filter((x) => x.code === c.code).length > 1 ? `${site.issuers[c.issuer].name} ${c.code}` : c.code} certification: ${list(has)} | ${site.name}`;
  const lead = gone ? (c.statusNote || 'This certification is retired.') : c.description;
  const extra = gone ? '' : [e.price && `Exam price ${e.price.split(/[.,] (?:or|for|The)/)[0]}`, e.questions && `${e.questions} questions`, e.duration].filter(Boolean).join(', ');
  let description = `${fullName(c)}. ${lead}${extra ? ` ${extra}.` : ''}`;
  if (description.length > 158) description = `${description.slice(0, 155).replace(/\s+\S*$/, '').replace(/[,.;:]$/, '')}...`;
  const domains = c.domains.map((d) => site.domains[d]).filter(Boolean);

  write(certPath(c), {
    title, description, nav: 'explore.html',
    crumbs: [[site.name, ''], ['All certifications', 'explore.html'], [c.code, certPath(c)]],
    schema: [{
      '@type': 'EducationalOccupationalCredential', '@id': `${site.base}${certPath(c)}#credential`,
      name: c.name, alternateName: c.code, description: c.description, url: site.base + certPath(c),
      credentialCategory: 'certification', sameAs: c.officialUrl,
      recognizedBy: { '@type': 'Organization', name: issuer(c) },
      ...(c.topics.length ? { competencyRequired: c.topics.map(topicName) } : {}),
    }],
    scripts: ['js/progress.js'],
    body: `<h1>${esc(fullName(c))}</h1>
<div class="two"><div class="read">
${gone ? `<div class="note warn"><p><strong>This certification is retired.</strong> ${esc(c.statusNote || '')}</p>${replacements.length ? `<p>Current option: ${replacements.map((r) => `<a href="${r.id}.html">${esc(fullName(r))}</a>`).join(', ')}</p>` : ''}</div>` : ''}
<p class="lede">${esc(c.description)}</p>
${!gone && c.statusNote ? `<div class="note${c.status === 'retiring' ? ' warn' : ''}"><p>${esc(c.statusNote)}</p></div>` : ''}
<h2>${gone ? 'Key facts' : 'Exam facts'}</h2>
<dl class="facts">${facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
${c.checked
    ? `<p class="meta"><span class="tag checked">Checked ${month(c.checked)}.</span> Prices are US list prices and can differ by country. <a href="${esc(c.officialUrl)}" rel="noopener">See ${esc(issuer(c))} for the official page</a>.</p>`
    : `<p class="meta">The exam price, length and pass mark for this one have not been checked against the issuer yet, so they are left out. <a href="${esc(c.officialUrl)}" rel="noopener">See ${esc(issuer(c))} for the official details</a>.</p>`}
${c.topics.length ? `<h2>What ${esc(c.code)} ${gone ? 'covered' : 'covers'}</h2>
${weighted ? `<table><thead><tr><th scope="col">Topic</th><th scope="col" class="num">Share of exam</th></tr></thead><tbody>${c.topics.map((t) => `<tr><td>${esc(topicName(t))}</td><td class="num">${esc(t.weight || '')}</td></tr>`).join('')}</tbody></table>` : `<ul>${c.topics.map((t) => `<li>${esc(topicName(t))}</li>`).join('')}</ul>`}` : ''}
<h2>Who it ${gone ? 'was' : 'is'} for</h2>
<p>${esc(c.whoIsItFor)}</p>
${c.careerRoles.length ? `<p>Related roles: ${esc(list(c.careerRoles))}.</p>` : ''}
${gone ? '' : `<h2>${esc(c.code)} requirements</h2>
<p>${esc(c.prerequisites.experience)}${/[.!]$/.test(c.prerequisites.experience) ? '' : '.'}</p>
${c.prerequisites.certs.length ? `<p>Certifications to look at first: ${c.prerequisites.certs.map((id) => `<a href="${id}.html">${esc(byId.get(id).code)}</a>`).join(', ')}.</p>` : ''}`}
</div>
<aside class="side" aria-label="Related">
${gone ? '' : `<h2><label for="progress">Your progress</label></h2><p><select id="progress" data-id="${c.id}"><option value="">Not started</option><option value="planned">Planned</option><option value="in-progress">In progress</option><option value="completed">Completed</option></select><br><span class="meta">Saved in this browser only.</span></p>`}
${c.prevCerts.length ? `<h2>Often taken before</h2><ul>${links(c.prevCerts)}</ul>` : ''}
${c.nextCerts.length ? `<h2>Often taken after</h2><ul>${links(c.nextCerts)}</ul>` : ''}
${inPaths.length ? `<h2>In these paths</h2><ul>${inPaths.map((p) => `<li><a href="../pathway.html#${p.id}">${esc(p.name)}</a></li>`).join('')}</ul>` : ''}
${domains.length ? `<h2>More like this</h2><ul>${domains.map((d) => `<li><a href="../${d.page}">${esc(d.title)}</a></li>`).join('')}</ul>` : ''}
</aside></div>`,
  });
}

// Topic pages and issuer pages
function hub(file, h1, title, intro, certs, extra = '') {
  const cur = certs.filter((c) => c.status !== 'retired').sort(byLevel);
  const old = certs.filter((c) => c.status === 'retired').sort((a, b) => a.name.localeCompare(b.name));
  const names = cur.slice(0, 5).map((c) => c.code);
  write(file, {
    title: `${title} | ${site.name}`,
    description: `${n(cur.length, 'current certification')} compared by level and price, including ${list(names.slice(0, names.slice(0, 4).join().length > 85 ? 2 : 4))}. Retired exams are marked.`,
    nav: 'explore.html',
    crumbs: [[site.name, ''], ['All certifications', 'explore.html'], [h1, file]],
    schema: [{ '@type': 'CollectionPage', name: h1, url: site.base + file, mainEntity: { '@type': 'ItemList', numberOfItems: cur.length, itemListElement: cur.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: fullName(c), url: site.base + certPath(c) })) } }],
    body: `<h1>${esc(h1)}</h1><p class="lede">${esc(intro)}</p>
${table(cur, '../')}
${old.length ? `<h2>Retired</h2><p>These no longer run. Each page says what to take instead, where there is a clear answer.</p>${table(old, '../')}` : ''}${extra}`,
  });
}
for (const [id, d] of Object.entries(site.domains)) {
  const p = site.paths.filter((x) => x.domains.includes(id));
  hub(d.page, d.title, d.title, d.intro, CERTS.filter((c) => c.domains.includes(id)),
    p.length ? `<h2>Suggested order</h2>${p.map((x) => pathBlock(x, '../', 'h3')).join('')}` : '');
}
for (const [id, i] of Object.entries(site.issuers)) {
  if (site.issuerPage(id)) hub(site.issuerPage(id), `${i.name} certifications`, `${i.name} certifications list`, i.intro, CERTS.filter((c) => c.issuer === id));
}

function pathBlock(p, up, tag) {
  return `<section id="${p.id}"><${tag}>${esc(p.name)}</${tag}><p>${esc(p.intro)}</p><ol class="steps">${p.steps.map(([id, why]) => {
    const c = byId.get(id);
    return `<li><a href="${up}${certPath(c)}"><strong>${esc(c.code)}</strong></a>${sameName(c) && c.name === c.code ? '' : ` ${esc(c.name)}`} ${statusText(c)}<br><span class="meta">${esc(why)}</span></li>`;
  }).join('')}</ol></section>`;
}

const options = (map) => Object.entries(map).map(([k, v]) => `<option value="${k}">${esc(v.short || v.name || v)}</option>`).join('');

// Catalogue
write('explore.html', {
  title: `${site.exploreTitle} | ${site.name}`,
  description: site.exploreDescription(live.length),
  nav: 'explore.html',
  crumbs: [[site.name, ''], ['All certifications', 'explore.html']],
  scripts: ['js/data.js', 'js/explore.js'],
  body: `<h1>${esc(site.exploreTitle)}</h1>
<p class="lede">${live.length} current certifications and ${retired.length} retired ones. Filter the list, or tick up to three to compare them.</p>
<form class="filters" id="filters" role="search">
<div class="grow"><label for="q">Search by name, code or topic</label><input type="search" id="q" name="q" placeholder="${esc(site.example)}" autocomplete="off"></div>
<div><label for="domain">Topic</label><select id="domain" name="domain"><option value="">All topics</option>${options(site.domains)}</select></div>
<div><label for="level">Level</label><select id="level" name="level"><option value="">All levels</option>${options(site.levels)}</select></div>
<div><label for="issuer">${site.issuerWord}</label><select id="issuer" name="issuer"><option value="">All</option>${options(site.issuers)}</select></div>
<div><label for="status">Status</label><select id="status" name="status"><option value="live">Current</option><option value="retired">Retired</option><option value="">Both</option></select></div>
</form>
<p class="meta" id="count" aria-live="polite"></p>
<section id="compare" aria-live="polite" hidden></section>
${table([...live].sort(byLevel).concat([...retired].sort((a, b) => a.name.localeCompare(b.name))), '', { compare: true, id: 'certs' })}
<p id="none" hidden>Nothing matches. Try a shorter search or clear a filter.</p>`,
});

// Changes
const dated = CERTS.filter((c) => c.statusDate && c.status !== 'current').map((c) => ({ c, t: Date.parse(c.statusDate.replace(/^By /, '')) }));
const recent = dated.filter((d) => d.t >= Date.parse('2026-01-01')).sort((a, b) => b.t - a.t).map((d) => d.c);
// One line per issuer and date, so a rename of a whole family counts once
const headlines = recent.filter((c, i) => recent.findIndex((x) => x.issuer === c.issuer && x.statusDate === c.statusDate && String(x.replacedBy) === String(c.replacedBy)) === i);
const older = retired.filter((c) => !recent.includes(c));
const changeTable = (certs) => `<div class="table-scroll"><table class="stack"><thead><tr><th scope="col">Exam</th><th scope="col">Name</th><th scope="col">Date</th><th scope="col">Take instead</th></tr></thead><tbody>${certs.map((c) => `<tr><th scope="row"><a href="${certPath(c)}">${esc(c.code)}</a></th><td>${esc(c.name)}</td><td data-l="Date">${esc(c.statusDate || 'Not confirmed')}</td><td data-l="Take instead">${(c.replacedBy || []).map((id) => `<a href="${certPath(byId.get(id))}">${esc(byId.get(id).code)}</a>`).join(', ') || 'No direct replacement'}</td></tr>`).join('')}</tbody></table></div>`;
write('changes.html', {
  title: `${site.changesTitle} | ${site.name}`,
  description: site.changesDescription,
  nav: 'changes.html',
  crumbs: [[site.name, ''], ['Retired and replaced', 'changes.html']],
  body: `<h1>${esc(site.changesTitle)}</h1><p class="lede">${esc(site.changesIntro)}</p>
<h2>2026 and 2027</h2>${changeTable(recent)}
${site.changesExtra ? `<h2>New and renamed</h2><ul class="read">${site.changesExtra.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}
${older.length ? `<h2>Earlier, or date not confirmed</h2>${changeTable(older)}` : ''}
<p class="meta">Checked ${month(site.checked)} against the issuers' own pages where they publish a date.</p>`,
});

// Paths
write('pathway.html', {
  title: `${site.pathTitle} | ${site.name}`,
  description: site.pathDescription,
  nav: 'pathway.html',
  crumbs: [[site.name, ''], ['Paths by role', 'pathway.html']],
  scripts: ['js/progress.js'],
  body: `<div class="two"><div class="read"><h1>${esc(site.pathTitle)}</h1>
<p class="lede">${esc(site.pathIntro)}</p>
<p>Start at the step that matches your experience. If you already work in the field, skip the entry-level exam. The order is a suggestion from this site, not a rule set by the issuers.</p>
${site.paths.map((p) => pathBlock(p, '', 'h2')).join('\n')}</div>
<aside class="side"><h2>Jump to</h2><ul>${site.paths.map((p) => `<li><a href="#${p.id}">${esc(p.name)}</a></li>`).join('')}</ul>
<div id="mine" hidden><h2>Your list</h2><ul></ul><p><button type="button" class="theme-btn" id="clear">Clear my list</button></p></div></aside></div>`,
});

// About
write('about.html', {
  title: `About ${site.name}: how the data is checked`,
  description: `Who runs ${site.name}, where the exam details come from, what "checked" means, and how to report a mistake.`,
  nav: 'about.html',
  crumbs: [[site.name, ''], ['About', 'about.html']],
  schema: [{ '@type': 'AboutPage', name: `About ${site.name}`, url: `${site.base}about.html`, author: AUTHOR }],
  body: `<div class="read"><h1>About ${esc(site.name)}</h1>${site.about({ live: live.length, retired: retired.length, checked: CERTS.filter((c) => c.checked).length, total: CERTS.length })}</div>`,
});

// Home
write('index.html', {
  title: site.homeTitle,
  description: site.homeDescription,
  nav: '',
  schema: [{ '@type': 'WebSite', name: site.name, url: site.base, description: site.homeDescription, author: AUTHOR, publisher: AUTHOR }],
  body: `<h1>${esc(site.homeH1)}</h1>
<p class="lede">${esc(site.homeIntro(live.length))}</p>
<form class="search" action="explore.html" role="search"><input type="search" name="q" aria-label="Search certifications" placeholder="${esc(site.example)}"><button class="btn">Search</button></form>
<div class="two"><div>
<h2>Paths by role</h2>
<div class="table-scroll"><table class="stack"><thead><tr><th scope="col">Goal</th><th scope="col">Suggested order</th></tr></thead><tbody>${site.paths.map((p) => `<tr><th scope="row"><a href="pathway.html#${p.id}">${esc(p.name)}</a></th><td>${p.steps.map(([id]) => `<a href="${certPath(byId.get(id))}">${esc(byId.get(id).code)}</a>`).join(', ')}</td></tr>`).join('')}</tbody></table></div>
<h2>Browse by topic</h2>
<ul class="cols">${Object.entries(site.domains).map(([id, d]) => `<li><a href="${d.page}">${esc(d.name)}</a> <span class="meta">${live.filter((c) => c.domains.includes(id)).length}</span></li>`).join('')}</ul>
<h2>Browse by ${lower(site.issuerWord)}</h2>
<ul class="cols">${Object.entries(site.issuers).map(([id, i]) => `<li><a href="${site.issuerPage(id) || `explore.html?issuer=${id}`}">${esc(i.name)}</a> <span class="meta">${live.filter((c) => c.issuer === id).length}</span></li>`).join('')}</ul>
</div>
<aside class="side"><h2>Recent changes</h2><ul>${headlines.slice(0, 8).map((c) => `<li><a href="${certPath(c)}">${esc(c.code)}</a> ${c.status === 'retiring' ? 'retires' : 'retired'} ${esc(c.statusDate)}${c.replacedBy && c.replacedBy.length ? `. Now <a class="nb" href="${certPath(byId.get(c.replacedBy[0]))}">${esc(byId.get(c.replacedBy[0]).code)}</a>` : ''}</li>`).join('')}</ul><p><a href="changes.html">All retired and replaced exams</a></p>
<h2>Guides on arnav.au</h2><p>${site.guides}</p></aside></div>`,
});

// Old addresses: certification.html?id=xyz moved to /cert/xyz.html
write('certification.html', {
  title: `Certification moved | ${site.name}`, description: 'This page has moved.', noindex: true,
  body: `<h1>This page has moved</h1><p>Each certification now has its own page. <a href="explore.html">Find it in the full list</a>.</p>
<script>
(function () {
  var id = (new URLSearchParams(location.search).get('id') || '').toLowerCase();
  if (/^[a-z0-9-]+$/.test(id)) location.replace('cert/' + id + '.html');
})();
</script>`,
});
fs.writeFileSync(path.join(ROOT, '404.html'), page({ ...site }, {
  path: '404.html', noindex: true, title: `Page not found | ${site.name}`, description: 'Page not found.',
  body: `<h1>Page not found</h1><p>The certification may have been removed or renamed. <a href="/explore.html">Search the full list</a>.</p>`,
}).replace(/(href|src)="(assets|js|explore|changes|pathway|about)/g, '$1="/$2').replace(/href="\.\/"/g, 'href="/"'));

// Drop pages for ids that no longer exist
for (const dir of ['cert', 'topic', 'issuer', 'provider']) {
  const abs = path.join(ROOT, dir);
  if (fs.existsSync(abs)) for (const f of fs.readdirSync(abs)) if (!written.includes(`${dir}/${f}`)) fs.unlinkSync(path.join(abs, f));
}
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap(site, ['index.html', ...written.filter((f) => f !== 'index.html')]));
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.base}sitemap.xml\n`);
console.log(`${written.length} pages`);

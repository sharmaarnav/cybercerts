// Filtering and side-by-side comparison for the certification list.
(function () {
  'use strict';
  var form = document.getElementById('filters');
  var rows = [].slice.call(document.querySelectorAll('#certs tbody tr'));
  var box = document.getElementById('compare');
  var params = new URLSearchParams(location.search);
  var fields = ['q', 'domain', 'level', 'issuer', 'status'];
  var picked = [];

  fields.forEach(function (f) { if (params.has(f)) form.elements[f].value = params.get(f); });

  function filter() {
    var v = {};
    fields.forEach(function (f) { v[f] = form.elements[f].value; });
    var words = v.q.toLowerCase().split(/\s+/).filter(Boolean);
    var shown = 0;
    rows.forEach(function (r) {
      var d = r.dataset;
      var ok = words.every(function (w) { return d.s.indexOf(w) > -1; })
        && (!v.domain || d.domains.split(' ').indexOf(v.domain) > -1)
        && (!v.level || d.level === v.level)
        && (!v.issuer || d.issuer === v.issuer)
        && (!v.status || (v.status === 'retired') === (d.status === 'retired'));
      r.hidden = !ok;
      if (ok) shown++;
    });
    document.getElementById('count').textContent = shown + (shown === 1 ? ' certification' : ' certifications');
    document.getElementById('none').hidden = shown > 0;
    var out = new URLSearchParams();
    fields.forEach(function (f) { if (v[f] && !(f === 'status' && v[f] === 'live')) out.set(f, v[f]); });
    history.replaceState(null, '', location.pathname + (out.toString() ? '?' + out : ''));
  }

  function cell(tag, text) {
    var el = document.createElement(tag);
    el.textContent = text;
    return el;
  }

  function compare() {
    box.hidden = picked.length === 0;
    box.textContent = '';
    rows.forEach(function (r) {
      var c = r.querySelector('input');
      c.disabled = picked.length >= 3 && !c.checked;
    });
    if (!picked.length) return;
    box.appendChild(cell('h2', 'Compare'));
    if (picked.length === 1) { box.appendChild(cell('p', 'Tick one or two more to see them side by side.')); return; }
    var certs = picked.map(function (id) { return CERTS.find(function (c) { return c.id === id; }); });
    var lines = [
      ['Exam price', function (c) { return c.exam.price; }],
      ['Questions', function (c) { return c.exam.questions; }],
      ['Time', function (c) { return c.exam.duration; }],
      ['Pass mark', function (c) { return c.exam.pass; }],
      ['Valid for', function (c) { return c.exam.validity; }],
      ['Requirements', function (c) { return c.prerequisites.experience; }],
      ['Who it is for', function (c) { return c.whoIsItFor; }]
    ];
    var wrap = document.createElement('div'); wrap.className = 'table-scroll';
    var table = document.createElement('table');
    var head = table.createTHead().insertRow();
    head.appendChild(cell('th', ''));
    certs.forEach(function (c) {
      var th = document.createElement('th'); th.scope = 'col';
      var a = cell('a', c.code); a.href = 'cert/' + c.id + '.html';
      th.appendChild(a); head.appendChild(th);
    });
    var body = table.createTBody();
    lines.forEach(function (l) {
      var tr = body.insertRow();
      var th = cell('th', l[0]); th.scope = 'row'; tr.appendChild(th);
      certs.forEach(function (c) { tr.appendChild(cell('td', l[1](c) || 'See issuer')); });
    });
    wrap.appendChild(table); box.appendChild(wrap);
    var b = cell('button', 'Clear comparison'); b.type = 'button'; b.className = 'btn quiet';
    b.addEventListener('click', function () {
      picked = [];
      rows.forEach(function (r) { r.querySelector('input').checked = false; });
      compare();
    });
    box.appendChild(b);
  }

  document.getElementById('certs').addEventListener('change', function (e) {
    var id = e.target.value;
    if (e.target.checked) picked.push(id); else picked = picked.filter(function (x) { return x !== id; });
    compare();
  });
  form.addEventListener('input', filter);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  filter();
})();

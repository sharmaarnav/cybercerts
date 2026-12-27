// Progress is kept in this browser only. Older versions of the site stored
// upper-case ids and true/false values, so both are read here.
(function () {
  'use strict';
  var KEY = 'ccProgress';
  var LABELS = { planned: 'planned', 'in-progress': 'in progress', completed: 'completed' };

  function load() {
    var out = {};
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || '{}');
      Object.keys(raw).forEach(function (k) {
        var v = raw[k] === true ? 'completed' : raw[k];
        if (LABELS[v]) out[k.toLowerCase()] = v;
      });
    } catch (e) { /* storage blocked */ }
    return out;
  }
  function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { /* storage blocked */ } }

  var select = document.getElementById('progress');
  if (select) {
    select.value = load()[select.dataset.id] || '';
    select.addEventListener('change', function () {
      var p = load();
      if (select.value) p[select.dataset.id] = select.value; else delete p[select.dataset.id];
      save(p);
    });
  }

  var mine = document.getElementById('mine');
  if (mine) {
    var p = load();
    var ids = Object.keys(p).filter(function (id) { return /^[a-z0-9-]+$/.test(id); });
    mine.hidden = ids.length === 0;
    ids.forEach(function (id) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = 'cert/' + id + '.html';
      a.textContent = id.toUpperCase();
      li.appendChild(a);
      li.appendChild(document.createTextNode(' ' + LABELS[p[id]]));
      mine.querySelector('ul').appendChild(li);
    });
    document.getElementById('clear').addEventListener('click', function () {
      try { localStorage.removeItem(KEY); } catch (e) { /* storage blocked */ }
      mine.hidden = true;
    });
  }
})();

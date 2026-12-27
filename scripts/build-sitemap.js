// Writes sitemap.xml from js/data.js. Run after adding or removing a certification:
//   node scripts/build-sitemap.js
'use strict';
var fs = require('fs');
var path = require('path');
var CERTS = require('../js/data.js').CERTS;

var BASE = 'https://cybercerts.arnav.au/';
var pages = ['', 'explore.html', 'pathway.html', 'about.html'];
var ids = Array.from(new Set(CERTS.map(function(c) { return c.id; })));

// The certification URLs must match the canonical set in js/certification.js.
var urls = pages.concat(ids.map(function(id) {
  return 'certification.html?id=' + encodeURIComponent(id);
}));

var xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + urls.map(function(u) { return '  <url><loc>' + BASE + u + '</loc></url>\n'; }).join('')
  + '</urlset>\n';

fs.writeFileSync(path.join(__dirname, '..', 'sitemap.xml'), xml);
console.log('sitemap.xml: ' + urls.length + ' URLs');

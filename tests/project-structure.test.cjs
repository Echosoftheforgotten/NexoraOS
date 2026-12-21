const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
const html = read('index.html');
const readme = read('README.md');
const security = read('SECURITY.md');

test('HTML entry point declares a usable HTML5 document shell', () => {
  assert.match(html, /^\s*<!doctype html>/i);
  assert.match(html, /<html\s+lang=["']en["']/i);
  assert.match(html, /<meta\s+charset=["']utf-8["']/i);
  assert.match(html, /<meta\s+name=["']viewport["']/i);
  assert.match(html, /<title>\s*NEXORA OS 3\.4\.9\b/i);
  assert.match(html, /<body(?:\s|>)/i);
});

test('in-app terminal banner contains the packaged version and copyright', () => {
  assert.ok(html.includes('NEXORA OS [Version 3.4.9 · Paint AI Studio]'));
  assert.ok(html.includes('Copyright (c) NEXORA. All rights reserved.'));
});

test('README points to the canonical live site and source repository', () => {
  assert.ok(readme.includes('https://echosoftheforgotten.github.io/NexoraOS/'));
  assert.ok(readme.includes('https://github.com/Echosoftheforgotten/NexoraOS'));
});

test('security guidance accurately describes the browser simulator boundary', () => {
  assert.match(security, /not a native operating\s+system/i);
  assert.match(security, /Never commit API keys, passwords, access tokens/i);
  assert.match(security, /browser storage is local to a browser profile and origin/i);
});

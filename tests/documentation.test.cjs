const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), 'utf8');

const documentation = [
  'docs/README.md',
  'docs/ARCHITECTURE.md',
  'docs/DATA-AND-PRIVACY.md',
  'docs/BROWSER-COMPATIBILITY.md',
  'docs/MAINTAINING.md',
  'docs/decisions/0001-single-file-static-application.md',
  'docs/decisions/0002-browser-origin-scoped-persistence.md'
];

test('documentation hub and every linked guide exist and are non-empty', () => {
  for (const relativePath of documentation) {
    const absolutePath = path.join(root, relativePath);
    assert.ok(fs.existsSync(absolutePath), `Missing documentation: ${relativePath}`);
    assert.ok(fs.statSync(absolutePath).size > 0, `Empty documentation: ${relativePath}`);
  }
});

test('documentation hub links resolve to repository files', () => {
  const index = read('docs/README.md');
  const links = [...index.matchAll(/\]\(([^)#]+\.md)\)/g)].map(match => match[1]);
  assert.ok(links.length >= 10, 'Expected the documentation hub to link to the key guides');
  for (const link of links) {
    const absolutePath = path.resolve(root, 'docs', link);
    assert.ok(
      absolutePath.startsWith(root + path.sep),
      `Documentation link escapes repository: ${link}`
    );
    assert.ok(fs.existsSync(absolutePath), `Broken documentation link: ${link}`);
  }
});

test('examples contain runnable JavaScript, Python and semantic HTML starter files', () => {
  const javascript = read('examples/javascript/hello.js');
  const python = read('examples/python/hello.py');
  const html = read('examples/html/starter-page.html');

  assert.doesNotThrow(() => new vm.Script(javascript), 'JavaScript example must parse');
  assert.match(python, /^apps = \[/m);
  assert.match(python, /enumerate\(apps, start=1\)/);
  assert.match(html, /<!doctype html>/i);
  assert.match(html, /<html lang="en">/i);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /addEventListener\("click"/);
});

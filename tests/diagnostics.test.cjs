const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scriptBlocks = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
assert.ok(scriptBlocks.length >= 2, 'Expected the early boot and application scripts');
const script = scriptBlocks[1][1];

function extractBetween(source, start, end) {
  const startAt = source.indexOf(start);
  assert.notEqual(startAt, -1, 'Missing source marker: ' + start);
  const endAt = source.indexOf(end, startAt);
  assert.notEqual(endAt, -1, 'Missing end marker: ' + end);
  return source.slice(startAt, endAt);
}

const validatorCode = extractBetween(script, 'function validVirtualName(name){', 'function esc(s){') +
  '\n' + extractBetween(script, 'function validateSavedVirtualTree(root){', 'function loadFS(){');
const validateTree = new Function(validatorCode + '\nreturn validateSavedVirtualTree;')();
const diagnosticsCode = extractBetween(script, 'function nxRunDiagnostics(){', 'function diagnosticsHTML(){');

function makeDiagnostics(options = {}) {
  const fileSystem = options.fileSystem || {
    name: 'NEXORA',
    type: 'folder',
    children: [{
      name: 'Documents',
      type: 'folder',
      children: [{ name: 'private.txt', type: 'file', content: 'PRIVATE FILE CONTENT MUST NOT LEAK' }]
    }]
  };
  const issue = options.issue || null;
  const data = options.data || new Map();
  const localStorage = options.localStorage || {
    getItem(key) { return data.has(key) ? data.get(key) : null; },
    setItem(key, value) { data.set(key, String(value)); },
    removeItem(key) { data.delete(key); }
  };
  const apps = options.apps || {
    explorer: { name: 'File Explorer', icon: '<svg></svg>' },
    diagnostics: { name: 'Diagnostics', icon: '<svg></svg>' }
  };
  const window = options.window || { Worker: function Worker(){}, isSecureContext: true };
  const document = options.document || { createElement(){ return { getContext(){ return {}; } }; } };
  const navigator = options.navigator || { onLine: true };
  const windows = options.windows || new Map();
  const factory = new Function(
    'fileSystem', 'fileSystemLoadIssue', 'validateSavedVirtualTree',
    'apps', 'window', 'document', 'navigator', 'localStorage', 'windows',
    diagnosticsCode + '\nreturn nxRunDiagnostics;'
  );
  return { run: factory(fileSystem, issue, validateTree, apps, window, document, navigator, localStorage, windows), data };
}

test('Diagnostics reports healthy browser and workspace checks', () => {
  const key = 'nexora-diagnostics-probe-v1';
  const { run, data } = makeDiagnostics({ data: new Map([[key, 'keep-this-value']]) });
  const report = run();
  assert.equal(report.version, '3.4.11');
  assert.equal(report.schema, 'nexora-diagnostics/v1');
  assert.equal(report.summary.total, 9);
  assert.equal(report.summary.failed, 0);
  assert.equal(report.summary.warnings, 0);
  assert.ok(report.checks.every(item => ['pass', 'warning', 'fail'].includes(item.status)));
  assert.equal(data.get(key), 'keep-this-value', 'the existing probe value must be restored');
});

test('Diagnostics warns about protected startup recovery without discarding valid starter data', () => {
  const { run } = makeDiagnostics({ issue: { message: 'Saved workspace could not be validated.' } });
  const report = run();
  const recovery = report.checks.find(item => item.name === 'Saved workspace recovery');
  const tree = report.checks.find(item => item.name === 'Virtual file structure');
  assert.equal(recovery.status, 'warning');
  assert.equal(tree.status, 'pass');
  assert.equal(report.summary.failed, 0);
});

test('Diagnostics reports storage quota failures without leaving a probe key behind', () => {
  const data = new Map();
  const localStorage = {
    getItem(key) { return data.has(key) ? data.get(key) : null; },
    setItem() { throw new Error('Storage quota exceeded'); },
    removeItem(key) { data.delete(key); }
  };
  const report = makeDiagnostics({ data, localStorage }).run();
  const storage = report.checks.find(item => item.name === 'Browser storage');
  assert.equal(storage.status, 'fail');
  assert.match(storage.detail, /Storage quota exceeded/);
  assert.equal(data.size, 0);
});

test('Diagnostics flags a failed restoration of an existing temporary probe value', () => {
  const key = 'nexora-diagnostics-probe-v1';
  const data = new Map([[key, 'original-value']]);
  let writes = 0;
  const localStorage = {
    getItem(k) { return data.has(k) ? data.get(k) : null; },
    setItem(k, value) {
      writes++;
      if (writes === 2) throw new Error('Restore denied');
      data.set(k, String(value));
    },
    removeItem(k) { data.delete(k); }
  };
  const report = makeDiagnostics({ data, localStorage }).run();
  const storage = report.checks.find(item => item.name === 'Browser storage');
  assert.equal(storage.status, 'fail');
  assert.match(storage.detail, /could not restore/i);
  assert.match(storage.detail, /Restore denied/);
});

test('Diagnostic report excludes file names, file contents and provider secrets', () => {
  const report = makeDiagnostics().run();
  const serialized = JSON.stringify(report);
  assert.doesNotMatch(serialized, /PRIVATE FILE CONTENT MUST NOT LEAK/);
  assert.doesNotMatch(serialized, /private\.txt/);
  assert.doesNotMatch(serialized, /api[_-]?key|password|secret/i);
  assert.match(serialized, /folders and 1 files/);
});

test('Diagnostics app and doctor command are reachable from the desktop runtime', () => {
  assert.match(script, /diagnostics:\{name:'Diagnostics',icon:nxIcon\('diagnostics'\)/);
  assert.match(script, /case'doctor':\{/);
  assert.match(script, /const commandNames=\['help','doctor'/);
  assert.match(script, /if\(id==='diagnostics'\)return diagnosticsHTML\(\)/);
  assert.match(script, /if\(w\.appId==='diagnostics'\)wireDiagnostics\(w\)/);
  assert.match(script, /'python','diagnostics'\]/);
  assert.match(script, /'help','diagnostics'\]\.map\(id=>appButton/);
});

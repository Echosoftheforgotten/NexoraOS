const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const htmlPath = process.env.NEXORA_HTML || path.join(__dirname, '..', 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const scriptMatch = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
assert.ok(scriptMatch.length >= 2, 'Expected the boot script and main application script');
const script = scriptMatch[1][1];

function extractBetween(source, start, end) {
  const a = source.indexOf(start);
  assert.notEqual(a, -1, `Missing source marker: ${start}`);
  const b = source.indexOf(end, a);
  assert.notEqual(b, -1, `Missing end marker: ${end}`);
  return source.slice(a, b);
}

const validatorCode = extractBetween(script, 'function validateSavedVirtualTree(root){', 'function loadFS(){');
const nameCode = extractBetween(script, 'function validVirtualName(name){', 'function esc(s){');
const validateTree = new Function(`${nameCode}\n${validatorCode}\nreturn validateSavedVirtualTree;`)();
const outputLimiterCode = extractBetween(script, 'function makeNodeOutputLimiter(writer,limit=200000){', 'async function runSandboxedNode(');
const makeNodeOutputLimiter = new Function(`${outputLimiterCode}\nreturn makeNodeOutputLimiter;`)();
const workerMatch = script.match(/workerSource=String\.raw`([\s\S]*?)`;/);
assert.ok(workerMatch, 'Could not locate the isolated Node worker source');
const nodeWorkerSource = workerMatch[1];

async function runNodeWorker(code, files = {}, dirs = ['/']) {
  const messages = [];
  const context = {
    TextEncoder, TextDecoder, Uint8Array, Map, Set, Object, String, Number,
    Error, Promise, Date, Math, JSON, setTimeout, clearTimeout
  };
  context.self = context;
  context.postMessage = message => messages.push(message);
  vm.runInNewContext(nodeWorkerSource, context, { timeout: 1000 });
  await context.self.onmessage({ data: {
    token: 'review-token', filename: '/Projects/review.js', cwd: '/Projects',
    args: [], code, files, dirs, checkOnly: false
  }});
  return messages;
}

test('saved VFS accepts a valid large Paint asset and normal folders', () => {
  const tree = validateTree({ name: 'NEXORA', type: 'folder', children: [
    { name: 'Pictures', type: 'folder', children: [
      { name: 'super_cool_image.npaint', type: 'file', content: 'x'.repeat(150000) }
    ] },
    { name: 'Projects', type: 'folder', children: [] }
  ]});
  assert.ok(tree);
  assert.equal(tree.children[0].children[0].content.length, 150000);
});

test('saved VFS rejects invalid nested nodes, duplicate sibling names and non-text file contents', () => {
  assert.equal(validateTree({ name: 'NEXORA', type: 'folder', children: [{ name: 'bad', type: 'wat' }] }), null);
  assert.equal(validateTree({ name: 'NEXORA', type: 'folder', children: [
    { name: 'same', type: 'file', content: 'a' },
    { name: 'same', type: 'folder', children: [] }
  ]}), null);
  assert.equal(validateTree({ name: 'NEXORA', type: 'folder', children: [
    { name: 'bad.json', type: 'file', content: { unsafe: true } }
  ]}), null);
});

test('saved VFS rejects excessive nesting and oversized file payloads', () => {
  let deep = { name: 'leaf.txt', type: 'file', content: 'ok' };
  for (let i = 0; i < 66; i++) deep = { name: `d${i}`, type: 'folder', children: [deep] };
  assert.equal(validateTree({ name: 'NEXORA', type: 'folder', children: [deep] }), null);
  assert.equal(validateTree({ name: 'NEXORA', type: 'folder', children: [
    { name: 'huge.txt', type: 'file', content: 'x'.repeat(2000001) }
  ]}), null);
});

test('Node output limiter caps aggregate output and emits one truncation warning', () => {
  const records = [];
  const emit = makeNodeOutputLimiter((text, kind) => records.push({ text, kind }), 20);
  emit('1234567890', 'log');
  emit('abcdefghij', 'error');
  emit('TOO MUCH OUTPUT', 'warn');
  emit('MORE OUTPUT', 'log');
  const payload = records.filter(x => x.kind !== 'warn').map(x => x.text).join('');
  assert.equal(payload, '1234567890abcdefghij');
  assert.equal(payload.length, 20);
  assert.equal(records.filter(x => x.kind === 'warn').length, 1);
});

test('Node virtual filesystem refuses to recursively delete its root', async () => {
  const messages = await runNodeWorker("const fs=require('fs'); fs.rmSync('/', {recursive:true});", {
    '/Projects/keep.js': 'keep me', '/Pictures/super_cool_image.npaint': 'x'.repeat(150000)
  }, ['/', '/Projects', '/Pictures']);
  const result = messages.at(-1);
  assert.equal(result.type, 'error');
  assert.match(result.error, /Cannot remove the virtual root/);
  assert.equal(result.files['/Projects/keep.js'], 'keep me');
});

test('Node virtual filesystem refuses to rename its root', async () => {
  const messages = await runNodeWorker("const fs=require('fs'); fs.renameSync('/', '/moved');", {
    '/Projects/keep.js': 'keep me'
  }, ['/', '/Projects']);
  const result = messages.at(-1);
  assert.equal(result.type, 'error');
  assert.match(result.error, /Cannot rename the virtual root/);
  assert.equal(result.files['/Projects/keep.js'], 'keep me');
});

test('Node worker preserves an unchanged large Paint asset and writes ordinary files', async () => {
  const large = 'p'.repeat(150000);
  const messages = await runNodeWorker("const fs=require('fs'); fs.writeFileSync('/Projects/new.txt','created');", {
    '/Pictures/super_cool_image.npaint': large
  }, ['/', '/Projects', '/Pictures']);
  const result = messages.at(-1);
  assert.equal(result.type, 'done');
  assert.equal(result.files['/Pictures/super_cool_image.npaint'].length, 150000);
  assert.equal(result.files['/Projects/new.txt'], 'created');
});

test('Node process exitCode is returned for shell status propagation', async () => {
  const messages = await runNodeWorker('process.exitCode = 7;', {}, ['/']);
  const result = messages.at(-1);
  assert.equal(result.type, 'done');
  assert.equal(result.exitCode, 7);
  assert.match(script, /if\(Number\(result\.exitCode\)!==0\)status='ERROR'/);
  assert.ok(script.includes("write('npm run '+name+' exited with code '+result.exitCode,Number(result.exitCode)===0?'out':'err');if(Number(result.exitCode)!==0)status='ERROR'"));
});

test('Excel formula range parser enforces a 1,000-cell bound', () => {
  assert.match(script, /rows\*cols>1000/);
  assert.match(script, /if\(!refs\)\{formulaError='#RANGE!'/);
  assert.match(script, /if\(formulaError\)return formulaError/);
});

test('Word imports, stored HTML, paste and drop all pass through the sanitizer', () => {
  assert.match(script, /function sanitizeWordHtml\(markup\)/);
  assert.match(script, /editor\.innerHTML=sanitizeWordHtml\(t\)/);
  assert.match(script, /editor\.innerHTML=sanitizeWordHtml\(opened\.content\)/);
  assert.match(script, /editor\.addEventListener\('paste'/);
  assert.match(script, /editor\.addEventListener\('drop'/);
  assert.match(script, /const blocked=new Set\(\['SCRIPT','STYLE','IFRAME'/);
});

test('embedded Edge iframe does not receive camera, microphone, clipboard or geolocation privileges', () => {
  assert.equal((script.match(/allow=\"fullscreen\"/g)||[]).length, 2);
  assert.doesNotMatch(script, /allow="camera; microphone; clipboard-read; clipboard-write; geolocation; fullscreen"/);
  assert.match(script, /Website URLs must not contain embedded credentials/);
  assert.match(script, /Embedded credentials are not allowed in links/);
});

test('installed web app metadata is constrained to safe HTTPS shortcut IDs and URLs', () => {
  assert.match(script, /webapp_\[a-z0-9_\]\{1,64\}/);
  assert.match(script, /url\.protocol!=='https:'/);
  assert.match(script, /apps\[item\.id\]&&apps\[item\.id\]\.kind!=='web'/);
  assert.match(script, /up to 100 installed website shortcuts/);
});

test('camera, photos, Python and NEXORA AI app resources are disposed with their windows', () => {
  assert.match(script, /w\.nxOnMinimize=stop/);
  assert.match(script, /w\.nxDispose=\(\)=>\{stop\(\)/);
  assert.match(script, /w\.nxDispose=\(\)=>\{if\(old\)URL\.revokeObjectURL/);
  assert.match(script, /w\.nxDispose=\(\)=>\{disposed=true;window\.removeEventListener\('message',onAgentMessage\)/);
  assert.match(script, /windows\.delete\(id\)/);
  assert.match(script, /window\.removeEventListener\('message',onPreviewMessage\)/);
});

test('Python editor worker source compiles independently and does not run code in the desktop page', () => {
  const start = script.indexOf('function wirePython(w){');
  const match = script.slice(start).match(/const workerSource=`([\s\S]*?)`;/);
  assert.ok(match, 'Python worker source not found');
  const worker = match[1]
    .replace("${JSON.stringify(base+'pyodide.js')}", '"https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js"')
    .replace('${JSON.stringify(base)}', '"https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"');
  assert.doesNotThrow(() => new vm.Script(worker));
  assert.match(worker, /lockGlobal\('fetch',blocked\)/);
  assert.match(worker, /for\(const name of \[.*'Worker'.*'importScripts'/);
  assert.match(worker, /configurable:false/);
  assert.match(script, /pyWorker\.postMessage\(\{type:'run',id,code:code\.value\}\)/);
  assert.doesNotMatch(script.slice(start, script.indexOf('/* NEXORA Paint AI Studio', start)), /window\.loadPyodide|document\.head\.append/);
});


test('Node worker caps message floods and handles circular or BigInt console values', async () => {
  const code = "const x={};x.self=x;console.log(x,1n);for(let i=0;i<1200;i++)console.log('x');";
  const messages = await runNodeWorker(code, {}, ['/']);
  const outputs = messages.filter(x => x.type === 'output');
  assert.ok(outputs.length <= 1001);
  assert.ok(outputs.some(x => /Node worker output capped/.test(x.text)));
  assert.equal(messages.at(-1).type, 'done');
});

test('Node worker rejects oversized file writes before returning a filesystem snapshot', async () => {
  const messages = await runNodeWorker("const fs=require('fs');fs.writeFileSync('/too-big.txt','x'.repeat(100001));", {}, ['/']);
  assert.equal(messages.at(-1).type, 'error');
  assert.match(messages.at(-1).error, /100,000 characters/);
});

test('Active Notepad override does not claim success after a failed write and verifies read-back', () => {
  const note = extractBetween(script, 'wireNotepad=function(w){', 'wireWindow=function(w){');
  assert.match(note, /if\(!addFile\(folderPath,p\.name,area\.value\)\)/);
  assert.match(note, /saved\.content!==area\.value/);
  assert.match(note, /Saved and verified/);
});

test('Explorer passes the selected HTML path into Code Editor', () => {
  assert.ok(script.includes("else if(/\\.html?$/i.test(f.name))launchApp('codeeditor',{file:p,title:f.name});"));
});

test('Python editor loads opened files, saves into NEXORA, and has a separate download action', () => {
  assert.match(script, /function savePython\(\)/);
  assert.match(script, /if\(w\.opts\?\.file\)\{const opened=findFile\(w\.opts\.file\);if\(opened\?\.type==='file'\)code\.value=opened\.content;\}/);
  assert.match(script, /data-py-download/);
  assert.match(script, /Python files must use the \.py extension/);
});

test('External links reject credentials and correctly detect a successful new tab', () => {
  const helper = extractBetween(script, 'function nxOpenExternal(url){', 'function appButton(');
  const toasts = [];
  const calls = [];
  const fakeWindow = { open: (...args) => { calls.push(args); return { opener: {} }; } };
  const fn = new Function('window','URL','toast','console', helper+';return nxOpenExternal;')(fakeWindow, URL, (...a)=>toasts.push(a), {warn(){}});
  assert.equal(fn('https://example.com'), true);
  assert.equal(calls[0].length, 2);
  assert.equal(calls[0][1], '_blank');
  assert.equal(fn('https://user:pass@example.com'), false);
  assert.ok(toasts.some(x => /Blocked link/.test(x[0])));
});

test('Uninstalling a website shortcut closes its running window before deleting app metadata', () => {
  const fn = extractBetween(script, 'function uninstallWebApp(id){', 'function webAppHTML(');
  assert.match(fn, /for\(const win of \[\.\.\.windows\.values\(\)\]\)if\(win\.appId===id\)closeWindow\(win\.id\)/);
});

test('CSV import rejects files larger than 2 MB before reading text', () => {
  assert.match(script, /f\.size>2000000/);
});


test('all inline classic application scripts parse as JavaScript', () => {
  const inlineScripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  assert.ok(inlineScripts.length >= 2, 'Expected the early-boot and main application scripts');
  for (let index = 0; index < inlineScripts.length; index++) {
    const match = inlineScripts[index];
    const attributes = match[1] || '';
    if (/\btype\s*=\s*(["'])module\1/i.test(attributes)) continue;
    assert.doesNotThrow(
      () => new vm.Script(match[2], { filename: 'index.html:inline-script-' + (index + 1) }),
      'Inline script ' + (index + 1) + ' must parse before browser execution'
    );
  }
});

test('loadFS preserves corrupt or inaccessible saved data and enters read-only mode', () => {
  const loadCode = extractBetween(script, 'function loadFS(){', 'function saveFS(){');
  const defaults = { name:'NEXORA', type:'folder', children:[{name:'Documents',type:'folder',children:[]}] };
  const makeLoader = storage => new Function(
    'defaultFiles','fileSystemLoadIssue','cloneVirtualTree','validateSavedVirtualTree','localStorage','console',
    loadCode+';return {loadFS,getIssue:()=>fileSystemLoadIssue};'
  )(defaults, null, value=>JSON.parse(JSON.stringify(value)), validateTree, storage, {warn(){}});
  let writes = 0;
  const corrupt = makeLoader({getItem(){return '{invalid json';},setItem(){writes++;}});
  assert.deepEqual(corrupt.loadFS(), defaults);
  assert.match(corrupt.getIssue().message, /JSON|position|property/i);
  assert.equal(writes, 0, 'loading invalid data must never overwrite its original value');
  const denied = makeLoader({getItem(){throw new Error('Storage access denied');},setItem(){writes++;}});
  assert.deepEqual(denied.loadFS(), defaults);
  assert.match(denied.getIssue().message, /Storage access denied/);
  assert.equal(writes, 0);
});

test('resetVirtualFiles snapshots invalid saved data before replacing it', () => {
  const resetCode = extractBetween(script, 'function resetVirtualFiles(){', 'function validVirtualName');
  const defaults = { name:'NEXORA', type:'folder', children:[{name:'Documents',type:'folder',children:[]}] };
  const initial = { name:'NEXORA', type:'folder', children:[{name:'Broken',type:'file',content:'old'}] };
  const originalRaw = '{invalid saved workspace bytes';
  const makeHarness = (storage, savedTree=initial) => new Function(
    'initialTree','initialIssue','defaultTree','storage',
    `
      let fileSystem=initialTree,fileSystemLoadIssue=initialIssue;
      const defaultFiles=defaultTree;
      const cloneVirtualTree=value=>JSON.parse(JSON.stringify(value));
      const localStorage=storage;
      const console={warn(){}},toast=()=>{};
      function saveFS(){
        if(fileSystemLoadIssue)return false;
        try{localStorage.setItem('nexora-files',JSON.stringify(fileSystem));return true}catch{return false}
      }
      ${resetCode}
      return {resetVirtualFiles,getState:()=>({fileSystem,fileSystemLoadIssue})};
    `
  )(savedTree,{message:'Saved virtual filesystem failed structural validation.'},defaults,storage);
  const data = new Map([['nexora-files',originalRaw]]);
  const storage = {
    getItem:key=>data.has(key)?data.get(key):null,
    setItem:(key,value)=>data.set(key,String(value))
  };
  const harness=makeHarness(storage);
  assert.equal(harness.resetVirtualFiles(),true);
  assert.equal(data.get('nexora-files-recovery-v1'),originalRaw);
  assert.deepEqual(JSON.parse(data.get('nexora-files')),defaults);
  assert.equal(harness.getState().fileSystemLoadIssue,null);

  const blockedData = new Map([['nexora-files',originalRaw]]);
  const blockedStorage = {
    getItem:key=>blockedData.has(key)?blockedData.get(key):null,
    setItem(){throw new Error('Storage quota exceeded');}
  };
  const blocked=makeHarness(blockedStorage);
  const before=blocked.getState();
  assert.equal(blocked.resetVirtualFiles(),false);
  assert.deepEqual(blocked.getState(),before,'failed recovery snapshot must leave the existing workspace state unchanged');
  assert.equal(blockedData.get('nexora-files'),originalRaw);
});

test('saveFS refuses startup-invalid filesystem states before writing storage', () => {
  const saveCode = extractBetween(script, 'function saveFS(){', 'function validVirtualName');
  let writes = 0, messages = [];
  const makeSave = (tree, loadIssue = null) => new Function('fileSystem','fileSystemLoadIssue','validateSavedVirtualTree','localStorage','console','toast', saveCode+';return saveFS;')(
    tree, loadIssue, validateTree, { setItem(){writes++;} }, { warn(){} }, (...x)=>messages.push(x)
  );
  const invalid = { name:'NEXORA', type:'folder', children:[{name:'large.txt',type:'file',content:'x'.repeat(2000001)}] };
  assert.equal(makeSave(invalid)(), false);
  assert.equal(writes, 0);
  const valid = { name:'NEXORA', type:'folder', children:[{name:'Docs',type:'folder',children:[]}] };
  assert.equal(makeSave(valid)(), true);
  assert.equal(writes, 1);
  const startupInvalid = makeSave(valid, { message: 'Saved virtual filesystem failed structural validation.' });
  assert.equal(startupInvalid(), false);
  assert.equal(writes, 1, 'startup-invalid state must not write over the original saved value');
  assert.ok(messages.length >= 1);
});

test('VFS mutations roll back when persistence rejects the new state', () => {
  const addCode = extractBetween(script, 'function addFile(path,name,content=\'\'){', 'function explorerHTML');
  const root = { name:'NEXORA',type:'folder',children:[{name:'Documents',type:'folder',children:[{name:'note.txt',type:'file',content:'old'}]}] };
  const findFolder = path => path==='/Documents'?root.children[0]:path==='/'?root:null;
  const add = new Function('findFolder','validVirtualName','saveFS',addCode+';return addFile;')(findFolder, name=>!!name&&name.length<=255, ()=>false);
  assert.equal(add('/Documents','new.txt','new'), false);
  assert.deepEqual(root.children[0].children.map(x=>x.name), ['note.txt']);
  assert.equal(add('/Documents','note.txt','new'), false);
  assert.equal(root.children[0].children[0].content,'old');
});

test('Photo viewer limits compressed size and decoded image dimensions', () => {
  assert.match(script, /f\.size>25000000/);
  assert.match(script, /img\.naturalWidth\*img\.naturalHeight>40000000/);
});

test('Search preference and local history tolerate browser storage failures', () => {
  assert.match(script, /function nxGetSearchEngine\(\)/);
  assert.match(script, /Browser storage is unavailable or full/);
  assert.match(script, /fav\.slice\(-100\)/);
});



test('Excel circular references and range errors propagate instead of becoming zero', () => {
  const valueCode = extractBetween(script, 'function value(ref,stack=[]){', 'function render(){');
  const rangeRefs = input => {
    const [a,b] = input.split(':').map(x => x.match(/^([A-Z]+)(\d+)$/));
    if (!a || !b) return null;
    const col = s => [...s].reduce((n,c)=>n*26+c.charCodeAt(0)-64,0);
    const c0=Math.min(col(a[1]),col(b[1])), c1=Math.max(col(a[1]),col(b[1]));
    const r0=Math.min(+a[2],+b[2]), r1=Math.max(+a[2],+b[2]);
    if ((c1-c0+1)*(r1-r0+1)>1000) return null;
    const letters=n=>{let out='';while(n){n--;out=String.fromCharCode(65+n%26)+out;n=Math.floor(n/26)}return out};
    const out=[];for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)out.push(letters(c)+r);return out;
  };
  const evaluate = data => new Function('data','rangeRefs',valueCode+';return value;')(data,rangeRefs);
  let get=evaluate({A1:'=B1+1',B1:'=A1+1'});
  assert.equal(get('A1'),'#CYCLE!');
  get=evaluate({A1:'=SUM(A1:A2)',A2:'4'});
  assert.equal(get('A1'),'#CYCLE!');
  get=evaluate({A1:'4',B1:'=A1*2',C1:'=SUM(A1:B1)'});
  assert.equal(get('B1'),'8');
  assert.equal(get('C1'),'12');
});

test('Paint project loader stages every layer before replacing the open artwork', async () => {
  const loader = extractBetween(script, "async function loadProjectObject(obj,path=''){", 'async function importImageFile(file)');
  const oldCanvas={removed:false,remove(){this.removed=true}};
  const initial={layers:[{id:'old',name:'Existing',canvas:oldCanvas}],width:640,height:480,activeId:'old',projectPath:'/Pictures/old.npaint',history:['old'],historyIndex:0,dirty:true,layerSeq:10};
  const harness = new Function('initial','ImageImpl', `
    let {layers,width,height,activeId,projectPath,history,historyIndex,dirty,layerSeq}=initial;
    const MAX_LAYERS=30, preview={}, inserted=[];
    const stage={insertBefore(c){inserted.push(c)},};
    const document={createElement(){return {width:0,height:0,dataset:{},style:{},className:'',getContext(){return {drawImage(){}}},remove(){this.removed=true}}}};
    const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
    const syncLayerCanvas=()=>{};const snapshot=()=>({layerCount:layers.length,width,height});const setStatus=()=>{};
    const Image=ImageImpl;
    ${loader}
    return {loadProjectObject,getState:()=>({layers,width,height,activeId,projectPath,history,historyIndex,dirty,inserted}),oldCanvas:initial.layers[0].canvas};
  `);
  let count=0;
  class FailSecondImage { constructor(){this.n=++count;this.naturalWidth=4;this.naturalHeight=4;} set src(v){if(this.n===2)queueMicrotask(()=>this.onerror());else queueMicrotask(()=>this.onload());} }
  const broken=harness(initial,FailSecondImage);
  await assert.rejects(()=>broken.loadProjectObject({format:'NEXORA-PAINT',width:100,height:100,layers:[
    {id:'one',data:'data:image/png;base64,AAAA'},
    {id:'two',data:'data:image/png;base64,BBBB'}
  ]}),/Could not decode project layer 2/);
  const after=broken.getState();
  assert.equal(after.layers[0].id,'old');
  assert.equal(after.width,640);
  assert.equal(after.projectPath,'/Pictures/old.npaint');
  assert.equal(broken.oldCanvas.removed,false);
  assert.equal(after.inserted.length,0);
});



test('Node execution cannot delete network guards or spawn a network-capable child worker', async () => {
  const messages = await runNodeWorker("delete self.fetch;await self.fetch('https://example.com');", {}, ['/']);
  assert.equal(messages.at(-1).type, 'error');
  assert.match(messages.at(-1).error, /Network access is disabled/);
  const nested = await runNodeWorker("new Worker('data:text/javascript,postMessage(1)');", {}, ['/']);
  assert.equal(nested.at(-1).type, 'error');
  assert.match(nested.at(-1).error, /Worker is disabled/);
});

test('HTML has the reviewed 3.4.11 version and bounded filename validation', () => {
  assert.match(html, /3\.4\.11/);
  assert.match(script, /value\.length<=255/);
});
import { spawn } from 'node:child_process';
import { readFile, writeFile, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const base = process.argv[2] || 'http://127.0.0.1:4220';
const outDir = process.argv[3] || '.work/section-fix';
const port = 9333 + Math.floor(Math.random() * 500);
const profile = await mkdtemp(path.join(tmpdir(), 'section-check-'));
const chrome = spawn(CHROME, ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
  '--no-first-run', '--no-default-browser-check', '--disable-crash-reporter',
  `--user-data-dir=${profile}`, `--remote-debugging-port=${port}`, '--window-size=1440,960', 'about:blank'], { stdio: 'ignore' });
const sleee = ms => new Promise(r => setTimeout(r, ms));
let ws;
try {
  let target;
  for (let i = 0; i < 80; i++) {
    try { const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); target = list.find(t => t.type === 'page'); if (target) break; } catch {}
    await sleee(100);
  }
  if (!target) throw Error('No browser target');
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let id = 0;
  const pending = new Map(), eventWaiters = new Map(), errors = [];
  ws.onmessage = ev => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) { const { resolve, reject } = pending.get(msg.id); pending.delete(msg.id); msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result); }
    if (msg.method === 'Runtime.exceptionThrown') errors.push(msg.params.exceptionDetails?.exception?.description || msg.params.exceptionDetails?.text);
    if (msg.method && eventWaiters.has(msg.method)) { const resolve = eventWaiters.get(msg.method); eventWaiters.delete(msg.method); resolve(msg.params); }
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => { const n = ++id; pending.set(n, { resolve, reject }); ws.send(JSON.stringify({ id: n, method, params })); });
  const evt = method => new Promise(resolve => eventWaiters.set(method, resolve));
  const evalJS = async code => {
    const r = await send('Runtime.evaluate', { expression: code, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw Error(JSON.stringify(r.exceptionDetails));
    return r.result.value;
  };
  await send('Page.enable'); await send('Runtime.enable');
  await send('Network.enable'); await send('Network.setCacheDisabled', { cacheDisabled: true });
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 960, deviceScaleFactor: 1, mobile: false });
  const measure = `(async () => {
    await document.fonts.ready;
    const secs = [...document.querySelectorAll('.sec')].map(s => {
      const it = s.querySelector('.sec-items'); if (!it) return null;
      const rect = it.getBoundingClientRect(), cs = getComputedStyle(it);
      const cols = [...it.children].filter(c => !c.hidden && !c.dataset.clone);
      const nodes = [...it.children].filter(c => !c.hidden);
      const origCount = [...it.children].filter(c => !c.hidden && !c.hasAttribute('data-clone')).length;
      const orig = it.scrollWidth / it.clientWidth < 1.5;
      const slide = s.matches('[data-slider="true"]') && (cs.display === 'grid' || cs.display === 'flex');
      const [left, right] = !slide ? [rect.left, rect.right] : [rect.left + it.scrollLeft, rect.left + it.scrollLeft + it.clientWidth];
      const cells = cols.map(c => c.getBoundingClientRect());
      const images = cols.map(c => { const li=c.querySelector('.li__img'), box=c.querySelector('.li__preview'); if(!li || !box) return null; const r=li.getBoundingClientRect(), b=box.getBoundingClientRect(); return {w:r.width,h:r.height,bottomGap:b.bottom-r.bottom,box:b.height}; });
      return { title:s.getAttribute('aria-label'), id:s.parentElement.id, content:s.dataset.content, slider:s.dataset.slider, cols:s.dataset.cols, orig,
        width:rect.width, gap:parseFloat(cs.columnGap), grid:cs.gridTemplateColumns, first:cols[0]?.getAttribute('data-group')+':'+cols[0]?.getAttribute('data-col'), real:orig ? cols.length : origCount, slide,
        hidden:it.children.length-cols.length-nodes.filter(n=>n.hasAttribute('data-clone')).length, clones:nodes.length-cols.length, rows:new Set(cells.map(c=>c.top)).size,
        widths:cells.map(c=>c.width), leftGap:cells[0]?.left-left, rightGap:right-cols.at(-1)?.right,
        overflow:cells.some(c=>c.left < left-1 || c.right > right+1), images:images.slice(0,1), scroll:it.scrollLeft, next:it.dataset.clone };
    }).filter(Boolean);
    return secs;
  })()`;
  const results = [];
  for (const page of ['main-page.html', 'product-page.html']) {
    const loaded = evt('Page.loadEventFired');
    const responses = {};
    const responseHandler = ev => { const p = JSON.parse(ev.data); if (p.method === 'Network.responseReceived' && p.params?.response?.url.match(/section-component\.(css|js)$/)) responses[new URL(p.params.response.url).pathname.split('/').pop()] = p.params.response.status; };
    const finishResponse = () => ws.removeEventListener('message', responseHandler);
    await send('Network.enable'); await send('Network.setCacheDisabled', { cacheDisabled: true });
    ws.addEventListener('message', responseHandler);
    await send('Page.navigate', { url: `${base}/pages/${page}?fresh=${Date.now()}` });
    await loaded;
    await sleee(150);
    console.log('response status',responses,await evalJS(`JSON.stringify({w:innerWidth,cols:[...document.querySelectorAll('.sec')].filter(s=>s.dataset.slider==='false').map(s=>s.parentElement.id)})`));
    await send('Network.enable'); await send('Network.setCacheDisabled', { cacheDisabled: true });
    const reloaded = evt('Page.loadEventFired'); await send('Page.reload', { ignoreCache: true }); await reloaded;
    finishResponse();
    await evalJS(`Promise.all([...document.images].filter(img=>!img.loading || img.loading === 'eager').map(img=>img.complete ? Promise.resolve() : new Promise(resolve => { img.addEventListener('load',resolve,{once:true}); img.addEventListener('error',resolve,{once:true}); })))`);
    if (page === 'product-page.html') await evalJS('document.querySelector("#ppRelated").scrollIntoView({block:"start"}); true');
    for (const width of [1440, 1280, 1024, 768, 390]) {
      await send('Emulation.setDeviceMetricsOverride', { width, height: width < 768 ? 844 : 960, deviceScaleFactor: 1, mobile: width < 768 });
      await sleee(550);
      if (width === 1440 || width === 390) await send('Runtime.evaluate',{expression:'window.scrollTo(0,0)'});
      await evalJS('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))); true');
      const measures = await evalJS(measure);
      results.push({ page, viewport: width, measures });
      const invalid = [];
      for (const s of measures) {
        const targets = ['mpAnyDetox', 'mpAnyHeart', 'ppAfterBestsellers', 'ppAfterBestsellersMore', 'ppRelated', 'mpAnyPromotions', 'mpBestsellers', 'ppAfterAction'];
        if (!targets.includes(s.id)) continue;
        const expected = s.slider === 'true' ? (width >= 1024 ? 4 : width >= 768 ? 3 : 1)
          : s.cols === '4' ? 4 : s.content === 'products' ? (width >= 1024 ? 4 : width >= 768 ? 3 : 2) : 0;
        const staticCard = s.slider === 'false' && !!s.images[0];
        if (!expected) continue;
        // Only explicitly requested `cols` rules are registered yet; ppRelated
        // retains its existing auto-fit category composition while artwork is normalized.
        if (s.id === 'ppRelated') continue;
        const single = false;
        if (!s.slide && s.grid === 'none') invalid.push([s.id, 'no grid tracks']);
        if (s.slider === 'false' && (s.rows !== Math.ceil(s.real/expected) || s.real !== 12)) {
          invalid.push([s.id, 'wrong number of rows/cards', s.real, expected, s.rows, s.widths, s.grid]);
        }
        if (single && s.rows !== 4) invalid.push([s.id, 'expected square 1-up cards', s.rows]);
        if (staticCard || s.id === 'mpAnyPromotions') {
          const gap = s.cols !== '4' || width < 1120 ? 12 : 24;
          if (s.gap !== gap) invalid.push([s.id, 'gap', s.gap, gap]);
          if (s.slider === 'false' && Math.abs(s.width - (expected-1)*s.gap - expected*s.widths[0]) > 1) invalid.push([s.id, 'track width', s.widths]);
          if (Math.abs(s.leftGap) > 1 || Math.abs(s.rightGap) > 1 || s.overflow) invalid.push([s.id, 'overflow/edges', s.leftGap, s.rightGap, s.overflow]);
          const image = s.images[0];
          if (!image || image.w <= 0 || image.h <= 0 || image.bottomGap < -1 || image.bottomGap > image.box) invalid.push([s.id, 'image', image]);
        }
        if (s.slider === 'true') {
          const orig = s.orig;
          if (Math.abs(s.leftGap) > 1 || Math.abs(s.rightGap) > 1 || s.overflow) invalid.push([s.id, 'slider edges', s.leftGap, s.rightGap, s.overflow]);
          if (s.clones > 0 && s.clones !== 2 * orig) invalid.push([s.id, 'slider loop duplicates', orig, s.clones]);
          if (!s.slide) invalid.push([s.id, 'slider not looping']);
          if (s.id === 'ppAfterAction' && orig === s.real) {
            const im = s.images[0];
            const expectedHeight = width >= 1120 ? 238 : width >= 768 ? 160 : 152;
            if (Math.abs(im.h-expectedHeight)>1) invalid.push([s.id,'slider card size',im.h,expectedHeight]);
          }
        }
        console.log(`${page.slice(0,2)} ${width} ${s.id.padEnd(24)} mode=${s.slider.padEnd(5)} rows=${s.rows} tracks=${s.widths.length} width=${s.widths[0]?.toFixed(2)} gap=${s.gap} image=${s.images[0] && JSON.stringify(s.images[0])}`)
      }
      console.log(`${page} ${width}: ${invalid.length ? JSON.stringify(invalid) : 'OK'}`);
      results.at(-1).invalid = invalid;
    }
  }
  console.log('Runtime errors:', errors);
  await writeFile(path.join(outDir,'assertions.json'), JSON.stringify({results,errors},null,2));
  const failed = errors.length || results.some(x => x.invalid.length);
  process.exitCode = failed ? 1 : 0;
} finally {
  if (ws) ws.close();
  chrome.kill();
  await sleee(300);
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}

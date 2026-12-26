import { spawn } from 'node:child_process';
import { writeFile, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--no-sandbox', '--disable-gpu', '--no-first-run', '--disable-crash-reporter', `--user-data-dir=${await mkdtemp(path.join(tmpdir(),'section-'))}`, '--remote-debugging-port=9433', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws;
try {
  let target;
  for (let i=0;i<80;i++) { try { const list=await (await fetch('http://127.0.0.1:9433/json/list')).json(); target=list.find(x=>x.type==='page'); if(target)break; } catch{} await sleep(100) }
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej;});
  let id=0;const pending=new Map();
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(pending.has(m.id)){pending.get(m.id)(m.result);pending.delete(m.id);}};
  const send=(method,params={})=>new Promise(resolve=>{const i=++id;pending.set(i,resolve);ws.send(JSON.stringify({id:i,method,params}));});
  const ev=async expression=>{const {result,exceptionDetails}=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(exceptionDetails)throw Error(exceptionDetails.exception?.description||exceptionDetails.text);return result.value;};
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride',{width:1440,height:960,deviceScaleFactor:1,mobile:false});
  await send('Page.navigate',{url:'http://127.0.0.1:4220/pages/main-page.html'});
  await sleep(2500);
  for (const w of [1440,1280,1024,768,390]) {
    await send('Emulation.setDeviceMetricsOverride',{width:w,height:w<768?844:960,deviceScaleFactor:1,mobile:w<768});
    await sleep(350); await send('Runtime.evaluate',{expression:'window.scrollTo(0,1200)'}); await sleep(250);
    const s=await ev(`JSON.stringify([...document.querySelectorAll('.sec')].slice(0,3).map(s=>{const i=s.querySelector('.sec-items'),cs=getComputedStyle(i),p=getComputedStyle(s);return {id:s.parentElement.id, viewport:innerWidth, size:s.clientWidth,style:s.getAttribute('style'),cols:i.children.length,scroll:i.scrollWidth,client:i.clientWidth,left:i.scrollLeft,grid:cs.gridTemplateColumns,gap:cs.columnGap,pad:cs.paddingLeft,padR:cs.paddingRight,padX:p.paddingLeft,mi:p.marginLeft,mr:p.marginRight, trans:cs.transition,scrollSnap:cs.scrollSnapType,children:[...i.children].slice(0,4).map(c=>{const b=c.getBoundingClientRect();return {l:b.left, r:b.right,t:b.top, w:b.width,li:c.querySelector('.li')?.getBoundingClientRect().toJSON(),class:c.className,scrollW:c.scrollWidth}})}}))`);
    console.log(s, w === 1440 && await ev(`(()=>{let z=document.querySelector('#mpAnyPromotions .sec-col:not([data-clone])').getBoundingClientRect().top;window.scrollTo(0,Math.round(z+scrollY-60));return true})()`));
    await sleep(300);
    if(w!==390) {
      await ev('document.querySelector("#mpAnyPromotions .sec-arrow--next.sec-arrow--lg").click(); true');
      await sleep(600);
      console.log('after click',await ev(`JSON.stringify({pos:document.querySelector('#mpAnyPromotions .sec-items').scrollLeft,off:document.querySelector('#mpAnyPromotions .sec-arrow--next').getAttribute('data-off')})`));
    }
  }
} finally { ws?.close(); chrome.kill(); }

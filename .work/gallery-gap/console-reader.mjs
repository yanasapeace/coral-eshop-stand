import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
const profile=await mkdtemp(path.join(tmpdir(),'col-browser-'));
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--no-sandbox', '--disable-gpu', '--no-first-run', '--disable-crash-reporter', '--user-data-dir='+profile, '--remote-debugging-port=9428', '--window-size=1440,1000','about:blank'], {stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
try {
  let target;for(let i=0;i<100;i++) {try {const list=await(await fetch('http://127.0.0.1:9428/json/list')).json();target=list.find(x=>x.type==='page');if(target)break;}catch{}await sleep(100)}
  if(!target)throw new Error('No browser');ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej});
  const events=[];let next=0;const pending=new Map();
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);p(m.result)}else if(m.method==='Runtime.exceptionThrown'||(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')||(m.method==='Log.entryAdded'&&m.params.entry.level==='error'))events.push(m.params)};
  const send=(method,params={})=>new Promise(resolve=>{const id=++next;pending.set(id,resolve);ws.send(JSON.stringify({id,method,params}))});
  for(const d of ['Page','Runtime','Log'])await send(d+'.enable');
  await send('Page.navigate',{url:'http://127.0.0.1:4288/pages/product-page.html?block=console'});await sleep(2200);
  console.log(JSON.stringify(events.map(x=>x.exceptionDetails?.exception?.description||x.exceptionDetails?.text||x.entry?.text||x.args?.map(y=>y.description||y.value).join(' ')).slice(0,25),null,2));
} finally {ws?.close();chrome.kill();await sleep(300);await rm(profile,{recursive:true,force:true}).catch(()=>{});}
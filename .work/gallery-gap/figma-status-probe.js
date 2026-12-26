(async()=>{
  await document.fonts.ready;
  await new Promise(r=>setTimeout(r,350));
  const blk=document.querySelector('#ppDescription .pd__col');
  const parts=[...blk.children];
  const para=parts.find(p=>p.querySelector('.pd__title')?.textContent==='What Collagen Promarine Tripeptides does for you');
  const rows=[...para.querySelectorAll('.pd__status-row')];
  const styles=e=>{const c=getComputedStyle(e),r=e.getBoundingClientRect();return {text:e.textContent,top:Math.round(r.top+scrollY),x:r.x,w:r.width,h:r.height,font:c.fontFamily.split(',')[0],size:c.fontSize,weight:c.fontWeight,line:c.lineHeight,color:c.color}};
  const intro=para.querySelector('.pd__text');
  const status=para.querySelector('.pd__statuses');
  const first=rows[0];
  const e=first.querySelector('.c3-icon'), i=e.querySelector('.c3-icon__icon'), s=getComputedStyle(e), cs=getComputedStyle(i);
  const b=e.getBoundingClientRect(), ib=i.getBoundingClientRect();
  const dot={w:b.width,h:b.height,mask:cs.maskImage.startsWith('url("data:image/svg+xml'),background:cs.backgroundColor,centerOffset:+(ib.left+ib.width/2-b.left-b.width/2).toFixed(2),top:+(b.top-first.getBoundingClientRect().top).toFixed(2),x:b.x};
  return JSON.stringify({viewport:innerWidth,titleOrder:parts.map(x=>x.querySelector('h2').textContent),nextTitle:parts[parts.indexOf(para)+1].querySelector('h2').textContent,paragraphBefore:intro.textContent,statusText:rows.map(r=>[...r.querySelectorAll('.pd__status-lead,.pd__status-detail')].map(e=>e.textContent)),lead:styles(para.querySelector('.pd__status-lead')),detail:styles(para.querySelector('.pd__status-detail')),intro:styles(intro),rowSpacing:+(rows[1].getBoundingClientRect().top-first.getBoundingClientRect().bottom).toFixed(2),headingSpacing:+(status.getBoundingClientRect().top-intro.getBoundingClientRect().bottom).toFixed(2),textOffset:+(first.querySelector('.pd__status-text').getBoundingClientRect().left-b.left).toFixed(2),dot,paragraph:styles(para),heading:styles(para.querySelector('h2')),oldQuote:!!blk.querySelector('.pd__quote')});
})()

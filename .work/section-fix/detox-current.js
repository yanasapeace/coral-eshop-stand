(async()=>{
 await document.fonts.ready; await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const host=document.querySelector('#mpAnyDetox'),it=host?.querySelector('.sec-items'),s=host?.closest('.sec'),h=host?.closest('.mp-sec'),main=host?.closest('main');if(!it)return JSON.stringify({title:host?'rendered without items':'not on page'});
 const b=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,b:r.bottom}};
 const cs=getComputedStyle(it),cards=[...it.children].filter(c=>!c.hidden);
 const first=cards[0], col=first?.getBoundingClientRect(), img=first?.querySelector('.li__img')?.getBoundingClientRect(), pre=first?.querySelector('.li__preview')?.getBoundingClientRect();
 return JSON.stringify({viewport:innerWidth,title:s?.querySelector('.c3-header__label')?.textContent||s?.ariaLabel||s?.getAttribute('aria-label'),section:s?.outerHTML.slice(0,230),parent:s?.parentElement?.outerHTML.slice(0,230),mainH:main?.getBoundingClientRect().height,host:h&&b(h),sectionData:{...s?.dataset},stripClass:it.className,stripStyle:it.getAttribute('style'),grid:cs.gridTemplateColumns,flow:cs.gridAutoFlow,gap:cs.columnGap,display:cs.display,overflow:cs.overflowX,width:it.clientWidth,scroll:it.scrollWidth,cols:cards.length,rows:new Set(cards.map(c=>c.getBoundingClientRect().top)).size,cardSizes:[...new Set(cards.map(c=>Math.round(c.getBoundingClientRect().width*100)/100))],card:b(first),previewW:pre?.width,imageW:img?.width,imageH:img?.height,titleText:s?.textContent?.slice(0,160)});
})()

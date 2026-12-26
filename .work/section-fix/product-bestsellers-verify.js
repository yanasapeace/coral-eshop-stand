(async()=>{
 await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const s=document.querySelector('#ppAfterBestsellers .sec'), it=s.querySelector('.sec-items'),cols=[...it.children].filter(c=>!c.hidden&&!c.dataset.clone),cs=getComputedStyle(it), b=it.getBoundingClientRect();
 const cards=cols.map(c=>c.getBoundingClientRect());const row=cards.filter(r=>Math.abs(r.top-cards[0].top)<1);const list=row.map(r=>+r.width.toFixed(2));
 return JSON.stringify({viewport:innerWidth,title:s.querySelector('.c3-header__label').textContent,grid:cs.gridTemplateColumns,flow:cs.gridAutoFlow,gap:cs.columnGap,colCount:cols.length,rowCount:new Set(cards.map(r=>r.top)).size,perRow:list.length,widths:list,firstY:Math.round(cards[0].top),secondY:Math.round(cards[4]?.top),left:[b.left,row[0].left,row.at(-1).right,b.right],client:it.clientWidth,scroll:it.scrollWidth,slide:cs.overflowX,slider:s.dataset.slider,colsAttr:it.dataset.cols,itemTypes:cols.map(c=>c.firstElementChild.className.split(' ')[0]),controls:cols.map(c=>c.children[0].clientHeight)});
})()

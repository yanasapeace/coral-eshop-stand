(async()=>{
 await document.fonts.ready; await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const s=document.querySelector('#mpAnyDetox .sec'), it=s.querySelector('.sec-items');const r=e=>e.getBoundingClientRect(),css=getComputedStyle(it),cards=[...it.children].filter(c=>!c.hidden);
 const b=r(it);const first=cards[0], bt=r(first), row=cards.filter(c=>Math.abs(r(c).top-bt.top)<1);
 const g=parseFloat(css.columnGap), inner=b.width-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight), colSize=(inner-3*g)/4, image=r(first.querySelector('.li__img'));
 return JSON.stringify({viewport:innerWidth,slider:s.dataset.slider,cols:s.dataset.cols,source:s.dataset.content,grid:css.gridTemplateColumns,flow:css.gridAutoFlow,gap:g,perRow:row.length,rows:new Set(cards.map(c=>r(c).top)).size,columns:row.map(c=>+r(c).width.toFixed(2)),rowSplit:[row.map(c=>r(c).left),r(row.at(-1)).right],expected:colSize,width:it.clientWidth,contentWidth:it.scrollWidth,overflow:css.overflowX,scrollSnap:css.scrollSnapType,image:[+image.width.toFixed(2),+image.height.toFixed(2)],cardStyle:first.getAttribute('style'),parentClasses:s.parentElement.className});
})()

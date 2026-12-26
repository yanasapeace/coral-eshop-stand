(async()=>{
 await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const s=document.querySelector('#mpAnyDetox .sec'),it=s.querySelector('.sec-items'),cs=getComputedStyle(it),cards=[...it.children].filter(c=>!c.hidden);
 const box=e=>{let b=e.getBoundingClientRect();return {left:+b.left.toFixed(2),right:+b.right.toFixed(2),width:+b.width.toFixed(2),top:+b.top.toFixed(2),bottom:+b.bottom.toFixed(2)}};
 const arr=cards.map(box),bp=box(it),first=cards[0],pic=box(first.querySelector('.li__img')),png=box(first.querySelector('.li__preview'));return JSON.stringify({viewport:innerWidth,title:s.querySelector('h2')?.textContent,colAttrs:s.dataset.cols,grid:cs.gridTemplateColumns,gap:cs.columnGap,flow:cs.gridAutoFlow,pane:bp,scrollWidth:it.scrollWidth,clientWidth:it.clientWidth,firstRow:arr.slice(0,4),rowSizes:arr.map(c=>c.width),cardStyles:cards.slice(0,4).map(c=>c.getAttribute('style')),images:[pic,png],overflow:cs.overflowX,snap:cs.scrollSnapType});
})()

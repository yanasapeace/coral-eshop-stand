(async()=>{
 await document.fonts.ready; await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const s=document.querySelector('#mpAnyDetox .sec'),it=s?.querySelector('.sec-items');
 if(!it)return JSON.stringify({page:location.pathname,width:innerWidth,missing:true,mainChildren:document.querySelector('#mpAnyDetox')?.innerHTML?.slice(0,150)});
 const cs=getComputedStyle(it),get=e=>e.getBoundingClientRect(), cards=[...it.children].filter(c=>!c.hidden&&!c.dataset.clone), first=cards[0], firstBox=get(first),preview=first.querySelector('.li__preview'),picture=first.querySelector('.li__img'),iBox=get(picture),prBox=get(preview);
 const row=cards.filter(c=>Math.abs(get(c).top-firstBox.top)<1);
 const overflow=cs.overflowX==='auto'||cs.overflowX==='scroll';
 const strip=get(it),left=strip.left-it.scrollLeft,right=left+it.clientWidth;
 return JSON.stringify({viewport:innerWidth,title:s.querySelector('h2')?.textContent||s.getAttribute('aria-label'),slider:s.dataset.slider,content:s.dataset.content,attrCols:s.dataset.cols,gridCss:cs.gridTemplateColumns,trackCount:cs.gridTemplateColumns.split(' ').length,flow:cs.gridAutoFlow,gap:cs.columnGap,width:it.clientWidth,contentWidth:it.scrollWidth,colCount:cards.length,row,colWidths:row.map(x=>get(x).width),colLefts:row.map(x=>get(x).left),colRight:get(row.at(-1)).right,stripLeft:left,stripRight:right,scrollable:overflow,first:it===document.querySelector('#mpAnyDetox .sec-items'),style:it.getAttribute('style'),preview:[prBox.width,prBox.height],image:[iBox.width,iBox.height,iBox.bottom,prBox.bottom],aria:it.getAttribute('aria-label'),buttons:first.querySelectorAll('.li__cart,.li__fav').length,allButtonSizes:[...new Set(cards.map(x=>x.querySelector('.li__cart')?.getBoundingClientRect().height))]});
})()

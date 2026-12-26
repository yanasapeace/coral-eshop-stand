(async()=>{
 const x=window.CoralSection,sl=x.PRESETS.products;
 const h=document.createElement('div');h.style.cssText='width:1440px';document.body.append(h);
 x.createSection(h,{title:'test',content:sl.content,groups:sl.groups,extra:sl.extra,slider:false,arrows:false,cols:0,groupOn:[true,true],colOn:[[true,true,true,true],[true,true,true,true]]});
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const s=h.querySelector('.sec'),it=s.querySelector('.sec-items');
 return JSON.stringify({screen:innerWidth,itemsClass:it.className,styles:it.style.cssText,rects:[...it.children].slice(0,5).map(c=>c.getBoundingClientRect().width),grid:getComputedStyle(it).gridTemplateColumns,script:[...document.scripts].map(s=>s.src).filter(Boolean)});
})()

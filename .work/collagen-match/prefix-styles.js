(async()=>{
 await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const g=document.querySelector('#ppTop .ptop'),main=g.querySelector('.ptop__main'),pg=g.querySelector('.ptop__gallery > .pgf');
 const raw=await (await fetch(document.querySelector('link[href*="product-top-v2.css"]').href)).text();
 const names=['ptop--cols','ptop--sticky-gallery','ptop--sticky-price'];
 const describe=()=>({kel:names.filter(n=>g.classList.contains(n)),p:getComputedStyle(pg).position,m:getComputedStyle(main).position,gap:getComputedStyle(g).columnGap,container:getComputedStyle(g).containerName,gTop:g.getBoundingClientRect().top,ph:g.getBoundingClientRect().height,mh:main.getBoundingClientRect().height});
 const original=describe();
 const s=document.createElement('style');s.textContent=raw;s.dataset.testcopy='';document.head.append(s);
 const withSecond=describe();
 const deferred=[...document.querySelectorAll('style')].filter(n=>!n.dataset.testcopy&&n.textContent.includes('sticky-gallery')&&n.textContent.includes('position:')).map(x=>[...x.textContent.matchAll(/[^{}]*sticky-gallery[^{}]*\{[^{}]*\}/g)].map(m=>m[0].slice(0,220))); 
 document.head.append((({newStyle})=>{return newStyle})({newStyle:s.cloneNode(true)}));
 return JSON.stringify({original,withSecond,deferred,sheets:[...document.styleSheets].filter(x=>x.href?.includes('product-top')).map(s=>s.href)});
})()

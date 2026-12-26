(async()=>{
 await document.fonts.ready; await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const s=document.querySelector('#ppAfterBestsellers .sec'),it=s.querySelector('.sec-items'),cs=getComputedStyle(it),cards=[...it.children].filter(c=>!c.hidden&&!c.dataset.clone),b=e=>{let r=e.getBoundingClientRect();return {x:Math.round(r.x),w:Math.round(r.width),h:Math.round(r.height),top:Math.round(r.top)}};
 return JSON.stringify({viewport:innerWidth,title:s.querySelector('h2')?.textContent,steps:cards.map(c=>[c.dataset.group,c.dataset.col,c.firstElementChild?.className,c.firstElementChild?.firstElementChild?.className,c.querySelector('h3,h4,.li__name')?.textContent?.slice(0,55)]),grid:cs.gridTemplateColumns,display:cs.display,cols:s.dataset.cols,slider:s.dataset.slider,content:s.dataset.content,banners:[...it.querySelectorAll('.bn')].map(x=>[b(x),x.textContent?.slice(0,90)]),positions:cards.map(b)});
})()

(async()=>{
 await new Promise(r=>setTimeout(r,2600));
 const top=document.querySelector('#ppTop .ptop'),g=top.querySelector('.pgf'),main=top.querySelector('.ptop__main'),ga=g.parentElement,pg=g.firstElementChild;
 const pos=e=>{const c=getComputedStyle(e),b=e.getBoundingClientRect();return {position:c.position,top:c.top,height:c.height,width:c.width,x:b.x,y:b.y,scrollHeight:e.scrollHeight,clientHeight:e.clientHeight,positionImportant:c.getPropertyPriority('position')}};
 const mobile=innerWidth<1024;
 if(mobile) for(const frame of g.querySelectorAll('.pgf__slide')) frame.scrollIntoView({block:'center',inline:'center'});
 await new Promise(r=>setTimeout(r,750));
 const photos=[...g.querySelectorAll('.pgf__img')].filter(i=>mobile?i.closest('.pgf__slide'):i.closest('.pgf__grid'));
 const before={title:top.querySelector('h1')?.textContent,price:top.querySelector('.ptop__price-line .pm-block__amount')?.textContent,grid:g.querySelectorAll('.pgf__grid .pgf__cell').length,slides:g.querySelectorAll('.pgf__slide').length,dots:g.querySelectorAll('.pgf__dot').length,badges:[...g.querySelectorAll('.pgf__badges')].filter(b=>b.getClientRects().length).length,photoSources:photos.map(i=>i.currentSrc),loaded:photos.filter(i=>i.complete&&i.naturalWidth>0).length,gridVisible:getComputedStyle(g.querySelector('.pgf__grid')).display!=='none',slideVisible:getComputedStyle(g.querySelector('.pgf__slider')).display!=='none',gallery:pos(g),galleryChild:pos(g.firstElementChild),main:pos(main),container:getComputedStyle(top).containerName,topY:scrollY};
 const base=Math.max(0,Math.round(await scrollY));
 scrollTo({top:base+180,behavior:'instant'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const after={scroll:scrollY,yGallery:Math.round(g.getBoundingClientRect().top),yMain:Math.round(main.getBoundingClientRect().top),stickyTop:getComputedStyle(g.firstElementChild).top};
 return JSON.stringify({viewport:innerWidth,before,after});
})()

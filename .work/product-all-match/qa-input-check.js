(async()=>{
  await document.fonts.ready;
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const sources={products:[...window.CoralProductCards.digestion,...window.CoralProductCards.energy],energy:window.CoralProductCards.energy,digestion:window.CoralProductCards.digestion};
  const result=[...document.querySelectorAll('main .sec-host')].map(h=>{
    const s=h.querySelector('.sec'),it=s?.querySelector('.sec-items'),raw=[...s.querySelectorAll('.li')];
    if(!raw.length)return {id:h.id,empty:true};
    const allCards=raw,nodes=raw.map(el=>el.parentElement),orig=[...new Set(nodes)];
    const origCards=cards.filter((el,i)=>nodes.indexOf(nodes[i])===i||!cards.slice(0,i).some(other=>other.textContent===el.textContent&&other.querySelector('img').src===el.querySelector('img').src&&other.querySelector('.li__name').textContent===el.querySelector('.li__name').textContent));
    // The slider repeats its source rows in groups; take order from its un-cloned slots when available.
    const unique=[];
    if(s.dataset.slider==='true'){
      for(const el of cards)if(!unique.some(other=>JSON.stringify([other.textContent,other.querySelector('img').getAttribute('src')])===JSON.stringify([el.textContent,el.querySelector('img').getAttribute('src')])) )unique.push(el);
      // A generic duplicate filter is unsafe with identical text (two H-500 offers). Keep the
      // actual grouping from section data, and validate clones against the painted originals.
    }
    const source=sources[h.id]||sources.energy;
    const picks=cards.flatMap((el,i,n)=>n.findIndex(other=>other.querySelector('.li__name').textContent===el.querySelector('.li__name').textContent)===i?[el]:[]);
    const mismatches=[];
    
    if(s.dataset.slider==='true'){
      const colSection=document.querySelector('#'+h.id+' .sec-col:not([data-clone])'); const paint=cards.slice(0,cards.length/3);
      for(let i=0;i<cards.length;i++){
        const el=cards[i],ref=paint[i%paint.length],base=source.find(o=>o.name===ref.querySelector('.li__name').textContent&&o.img===el.querySelector('.li__img').getAttribute('src'));
        if(!base||base.name!==ref.querySelector('.li__name').textContent||el.querySelector('.li__name').textContent!==ref.querySelector('.li__name').textContent||el.querySelector('.li__img').getAttribute('src')!==base.img||el.querySelector('.li__now').textContent!==base.price||[...el.querySelectorAll('.li__badges > .li__badge')].map(e=>e.textContent).join()!==base.badges.map(x=>x.text).join())mismatches.push({i,name:el.querySelector('.li__name').textContent,reference:ref.querySelector('.li__name').textContent,expected:base.name,price:el.querySelector('.li__now').textContent,expectPrice:base.price,expectedImg:base.img.slice(-30),img:el.querySelector('.li__img').getAttribute('src').slice(-30),sourceName:ref.querySelector('.li__name').textContent,badges:[...el.querySelectorAll('.li__badges>.li__badge')].map(e=>e.textContent)});
      }
    } else {
      for(const el of allCards){
        const n=el.querySelector('.li__name')?.textContent,src=el.querySelector('.li__img')?.getAttribute('src'),price=el.querySelector('.li__now')?.textContent,badges=[...el.querySelectorAll('.li__badges > .li__badge')].map(e=>e.textContent);
        const base=source.find(o=>o.name===n&&o.img===src);
        if(!base||base.price!==price||base.badges.map(x=>x.text).join()!==badges.join()) mismatches.push({name:n,price,badges,src,base});
      }
    }
    const first=allCards[0], node=first.parentElement, stripOn=s.dataset.slider==='false'&&!!it;
    return {id:h.id,totalCards:raw.length,slots:orig.length,cards:cards.length,first:cards[0].querySelector('.li__img').getAttribute('src'),oldNodes:raw.filter(el=>el.querySelector('.li__old,.li__qty')).length,ranges:raw.filter(el=>el.querySelector('.li__old,.li__qty')&&getComputedStyle(el.querySelector('.li__old,.li__qty')).display!=='none').length,wrongAmounts:raw.filter(el=>el.querySelectorAll('.li__now').length!==1).length,overflowPrices:cards.filter(el=>el.querySelector('.li__now')?.scrollWidth>el.querySelector('.li__now')?.clientWidth).length,outerWidth:it?.scrollWidth,client:it?.clientWidth,gap:it&&getComputedStyle(it).columnGap,grid:it?.style.gridTemplateColumns||getComputedStyle(it).gridTemplateColumns,width:cards.length>1&&s.dataset.cols==='4'&&stripOn?node.getBoundingClientRect().width:null,mismatch:mismatches};
  });
  return JSON.stringify(Object.assign({width:innerWidth}, {result}));
})()

(async()=>{
  await document.fonts.ready;
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const sites=window.CoralProductCards;
  const expectedFor={
    ppRelated:sites.energy,ppRelatedMore:sites.digestion,
    ppAfterAction:[...sites.digestion,...sites.energy],
    ppAfterBestsellers:sites.energy,ppAfterBestsellersMore:sites.digestion,
  };
  const result=Object.entries(expectedFor).map(([id,expected])=>{
    const host=document.getElementById(id),section=host?.querySelector('.sec');
    const cards=[...host.querySelectorAll('.sec-items .sec-col > .li')];
    if(!cards.length)return{id,missing:true};
    const card=el=>{
      const value=name=>el.querySelector(name)?.textContent;
      return {name:value('.li__name'),price:value('.li__now'),img:el.querySelector('.li__img')?.getAttribute('src'),badges:[...el.querySelectorAll('.li__badge')].map(e=>e.textContent).join('|')};
    };
    const matches=expected.map(o=>({...o,badges:o.badges.map(x=>x.text).join('|')}));
    const wrong=[],oldAmountNodes=[],overflow=[];
    cards.forEach((el,i)=>{
      const actual=card(el),want= matches.find(o=>o.name===actual.name&&o.img===actual.img);
      if(!want||actual.price!==want.price||actual.badges!==want.badges||actual.img!==want.img)wrong.push({i,actual,want});
      if(el.querySelector('.li__old,.li__qty'))oldAmountNodes.push(i);
      if(actual.price && el.querySelector('.li__now').scrollWidth>el.querySelector('.li__now').clientWidth)overflow.push(i);
    });
    return {id,slider:section.dataset.slider,cols:section.dataset.cols,total:cards.length,original:cards.filter(el=>!el.closest('[data-clone]')).length,oldAmountNodes:oldAmountNodes.length,overflow:overflow.length,wrong};
  });
  const products=[...document.querySelectorAll('main .sec-items > .sec-col > .li')];
  return JSON.stringify({viewport:innerWidth,cards:products.length,oldAmounts:products.filter(c=>c.querySelector('.li__old,.li__qty')).length,rangeLabels:products.filter(c=>[...c.querySelectorAll('.li__pts')].some(e=>e.getClientRects().length>0)).length,result});
})()

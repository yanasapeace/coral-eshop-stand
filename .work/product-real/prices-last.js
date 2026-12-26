(async()=>{
  await document.fonts.ready;
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const live = e => [...e.getClientRects()].length > 0 && getComputedStyle(e).visibility !== 'hidden';
  const info = e => {
    const r=e.getBoundingClientRect();
    return {visible:live(e),h:Math.round(r.height),w:Math.round(r.width)};
  };
  const amount = '.li__now';
  const rows=[];
  for (const s of document.querySelectorAll('.sec')) {
    const it=s.querySelector('.sec-items'),cards=[...s.querySelectorAll('.li')];
    if (!it || !cards.length) continue;
    const cols=[...it.children].filter(c=>!c.hidden&&!c.dataset.clone).slice(0,4);
    const first=cards[0], pre=first.querySelector('.li__preview'), pic=first.querySelector('.li__img');
    rows.push({id:s.parentElement.id,slider:s.dataset.slider,cols:s.dataset.cols,n:cols.length,gap:getComputedStyle(it).columnGap,width: Math.round(cols[0]?.getBoundingClientRect().width*10)/10,
      visibleFirstAmounts:cards.filter(c=>live(c.querySelector(amount))).length,
      visibleSecondAmounts:cards.filter(c=>[...c.querySelectorAll('.li__old,.li__qty')].some(live)).length,
      otherAmountNodes:cards.filter(c=>c.querySelectorAll(amount).length!==1).length,
      widthOfPrice:info(first.querySelector(amount)),overflowPrice:first.querySelector(amount).scrollWidth>first.querySelector(amount).clientWidth,
      imgAlt:pic.getAttribute('alt'),preview:info(pre),imgEqualsAltWidth: Math.abs(pre.getBoundingClientRect().width-pic.getBoundingClientRect().width)<1,
      inPagePrice:cards.every(c=>getComputedStyle(c.querySelector('.li__old')||c).display!=='inline' || !c.querySelector('.li__old'))});
  }
  return JSON.stringify({viewport:innerWidth,page:location.pathname,rows});
})()

(async()=>{
  await document.fonts.ready;
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const catalogue=(window.CoralProductCards?[...window.CoralProductCards.digestion,...window.CoralProductCards.energy]:[]);
  const listing=[...document.querySelectorAll('.li'),...document.querySelectorAll('.listing-item')].flatMap(el=>el.classList.contains('li')?[el]:[...el.querySelectorAll('.li')]);
  const rows=listing.map(el=>{
    const scopes=el.closest('.sec-items');
    const originalLocation=scopes&&getComputedStyle(scopes).display!=='none'&&(window.innerWidth<1024||!!el.closest('.view')).toString();
    const amount=el.querySelector('.li__now'), value=amount?.textContent.trim();
    const snapshot=el.querySelector('img')?.getAttribute('src')||'';
    const stored=catalogue.find(x=>x.img===snapshot)?.price;
    const display=value?window.productDisplayPrice(el.dataset.rawPrice||stored||value):null;
    return {value,raw:el.dataset.rawPrice||null,visible:!!el.getClientRects().length,rangeSeparation:/^\d[\d.,]*\s*[–—−-]\s*\d/.test(value||''),second:el.querySelector('.li__old')?.textContent?.trim()||null,amountMismatch:value&&display!==value};
  });
  const currencies=rows.flatMap((r,i)=>r.value?[{i,text:r.value}]:[]);
  const bad=rows.filter(r=>r.rangeSeparation||r.amountMismatch||(r.visible&&r.second));
  return JSON.stringify({page:location.pathname,width:innerWidth,totalCards:rows.length,checked:rows.filter(r=>r.value&&(r.raw||catalogue.some(x=>x.img===listing[rows.indexOf(r)]?.querySelector('img')?.getAttribute('src')))).length,displayed:rows.filter(r=>r.visible).length,samples:[...new Set(currencies.map(r=>r.text))].slice(0,12),bad,
    hasFormatter:typeof window.productDisplayPrice});
})()

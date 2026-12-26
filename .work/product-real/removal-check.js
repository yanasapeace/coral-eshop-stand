(async()=>{
  await document.fonts.ready;
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const top=document.getElementById('ppTop');
  const tabs=[...top.querySelectorAll('.ptop__tab')];
  const price=top.querySelector('.ptop__price-line .pm-block__amount');
  return JSON.stringify({
    viewport:innerWidth,
    title:top.querySelector('h1')?.textContent,
    price:price?.textContent,
    gallery:top.querySelectorAll('.pgf__grid .pgf__cell').length,
    products:document.querySelectorAll('main .sec-items > .sec-col > .li').length,
    hasDietaryNotice:top.textContent.includes('This product is a dietary supplement'),
    hasReturnNotice:top.textContent.includes('Products of satisfactory quality cannot be exchanged or returned'),
    disclaimers:top.querySelectorAll('.ptop__disclaimer').length,
    mobileDisclaimers:!!top.querySelector('.ptop__disclaimer-mobile')?.getClientRects().length,
    tabs:tabs.map(tab=>({text:tab.textContent.trim(),border:parseFloat(getComputedStyle(tab).borderTopWidth)}))
  });
})()

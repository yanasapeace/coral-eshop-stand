(async()=>{
  await document.fonts.ready;
  await new Promise(r=>setTimeout(r,250));
  const block=document.querySelector('#ppDescription .pd__col').children[2];
  const intro=block.querySelector('.pd__text');
  const status=block.querySelector('.pd__statuses');
  const rows=[...status.children];
  const rect=e=>e.getBoundingClientRect();
  const lead=rows[0].querySelector('.pd__status-lead');
  const detailed=rows[0].querySelector('.pd__status-detail');
  const cs=getComputedStyle(lead),ds=getComputedStyle(detailed);
  const icon=rows[0].querySelector('.c3-icon'),svg=icon.querySelector('.c3-icon__icon');
  const bs=getComputedStyle(svg),ir=rect(svg), rr=rect(rows[0]), ib=rect(icon);
  return JSON.stringify({viewport:innerWidth,leadCount:rows.length,lines:rows.map(r=>[r.querySelector('.pd__status-lead').textContent,r.querySelector('.pd__status-detail')?.textContent]),gap:+(rect(status).top-rect(intro).bottom).toFixed(2),rowsInside:+(rect(status).height-rows.reduce((a,r)=>a+rect(r).height,0)).toFixed(2),leadSvg:+(rect(detailed).top-rect(lead).bottom).toFixed(2),leadFont:[cs.fontFamily,cs.fontSize,cs.fontWeight,cs.lineHeight,cs.letterSpacing],detailFont:[ds.fontFamily,ds.fontSize,ds.fontWeight,ds.lineHeight,ds.letterSpacing],dot:[rr.x,ib.x,ib.width,ib.height,ir.width,ir.height,ir.top-rr.top,bs.backgroundColor,bs.inset,bs.maskSize],text:+(rect(lead).left-ib.left-ib.width).toFixed(2),statusAfterIntro:rect(intro).bottom<rect(status).top,lastVisible:rect(rows.at(-1)).bottom<=rect(status).bottom+.5,nextText:block.parentElement.nextElementSibling?.querySelector('h2')?.textContent,descriptionHeight:rect(document.getElementById('ppDescription')).height,fontLoaded:document.fonts.check('600 14px Inter')});
})()

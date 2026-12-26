// Plug the ProductInfo type=certificates body into the existing real Vue info sheet.
// The sheet still owns the overlay, placement/width, title and closing behavior.
(() => {
  const cert=window.ProductInfo?.certificates;
  if(!cert)return;
  const css=document.createElement('style');css.dataset.component='product-info-certificates';css.textContent=`
    .sortSheet__info .pp-certificates{display:flex;flex-direction:column;gap:24px;width:100%}
    .sortSheet__info .pp-certificates__group{display:flex;flex-direction:column;gap:8px}
    .sortSheet__info .pp-certificates__lead{margin:0;color:rgb(var(--c3-st-content-foreground-color-neutral-primary))}
    .sortSheet__info .pp-certificates__list{margin:0;padding:0;list-style:none}
    .sortSheet__info .pp-certificates__file .pi__file{gap:16px}
    .sortSheet__info .pp-certificates__file .pi__file-name{overflow-wrap:anywhere}
  `;document.head.append(css);
  const prepare=e=>{
    const host=e.detail?.host||document.querySelector('#ppTop [data-info-mount]');
    if(!host||host.dataset.infoType!=='certificates')return;
    host.dataset.infoHtml=cert.render(cert.data);
    host.dataset.infoTitle=cert.title;
    const info=document.querySelector('#ppTop [data-info-mount]');
    if(info&&!info.dataset.infoHtml)info.dataset.infoHtml=host.dataset.infoHtml;
  };
  // Capture phase sets the payload before the catalog's catalog:info-open listener.
  document.addEventListener('catalog:info-open',prepare,true);
  const syncOnOpen=e=>{
    const host=e.detail?.host;
    if(!host||host.dataset.infoType!=='certificates')return;
    document.querySelectorAll('.sortSheet__info').forEach(el=>{if(el.closest('[data-info-type="certificates"]'))el.innerHTML=host.dataset.infoHtml});
  };
  document.addEventListener('pp:certificates-sheet-mounted',syncOnOpen);
  // Set payload while ProductTop mounts the info drawer on the existing event path.
  document.addEventListener('catalog:info-open',e=>{if(e.detail?.host?.dataset.infoType==='certificates')queueMicrotask(()=>document.dispatchEvent(new CustomEvent('pp:certificates-sheet-mounted',{detail:e.detail})))},false);
  const sheet=document.querySelector('#ppTop [data-info-mount]');if(sheet){sheet.dataset.infoType='certificates';sheet.dataset.infoTitle=cert.title;sheet.dataset.infoHtml=cert.render(cert.data)};
  window.PPInfoCertificates=cert;
})();

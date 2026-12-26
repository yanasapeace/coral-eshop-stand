// type=certificates is a Product Info sheet variant (Figma 11793:118375).
// Render from the existing product-info document rows; PDFs are not opened without
// their actual URLs. Present with the same Vue C3 sheet runtime as howto/manufacturing.
(() => {
  const certificates = {
    type:'certificates',
    title:'Certificates',
    data:{groups:[
      { title:'This product has been clinically certified',files:[
        { kind:'certificate',name:'B-Luron sertificate_RU.pdf' },
        { kind:'certificate',name:'B-Luron sertificate_ENG.pdf' },
      ] },
      { title:'Materials',files:[{kind:'brochure',name:'B-Luron borchure.pdf'}] },
    ]},
  };
  const esc=text=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // Reuse the actual product-info file row. Only the layout wrapper is specific to
  // this Product Info variant; PDF tile and filename are the stand's original.
  const row=file=>{
    const tile=file.kind==='certificate'
      ? '<span class="pi__pdf" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8.5" r="5.2" stroke="currentColor" stroke-width="1.4"/><path d="m8.5 12.5-2.1 7.4 5.6-3.1 5.6 3.1-2.1-7.4m-3.8-7 .8 1.6 1.9.3-1.4 1.4.3 1.9-1.6-.9-1.6.9.3-1.9-1.4-1.4 1.9-.3z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/></svg></span>'
      : '<span class="pi__pdf c3-text c3-font--label--xxs" aria-hidden="true">PDF</span>';
    return `<li class="pp-certificates__file"><div class="pi__file">${tile}<span class="pi__file-name c3-text c3-font--heading--xxs">${esc(file.name)}</span></div></li>`;
  };
  certificates.render=()=>`<div class="pp-certificates">${certificates.data.groups.map(group=>`<section class="pp-certificates__group" aria-label="${esc(group.title)}"><p class="pp-certificates__lead c3-text c3-font--body--md">${esc(group.title)}</p><ul class="pp-certificates__list">${group.files.map(row).join('')}</ul></section>`).join('')}</div>`;
  if (!window.ProductInfo) return;
  const base=window.ProductInfo.render;
  window.ProductInfo.certificates=certificates;
  window.ProductInfo.render=function(type, options={}){return type==='certificates'?certificates.render(options.data||certificates.data):base?.(type,options)};
})();

// See certificates is a Product Info drawer variant (type=certificates, RFD 11793:118375).
// The Vue SortMenu instance and its C3 ActionSheet already own the overlay, open/close
// states, width and focus. Only the body from its schema is populated with our rows.
(() => {
  const cert=window.ProductInfo?.certificates;
  if(!cert)return;
  const style=document.createElement('style');
  style.dataset.component='product-info-certificates';
  style.textContent=`
    .sortSheet__info .pp-certificates{display:flex;flex-direction:column;gap:24px;width:100%}
    .sortSheet__info .pp-certificates__group{display:flex;flex-direction:column;gap:8px}
    .sortSheet__info .pp-certificates__lead{margin:0;color:rgb(var(--c3-st-content-foreground-color-neutral-primary))}
    .sortSheet__info .pp-certificates__list{margin:0;padding:0;list-style:none}
    .sortSheet__info .pp-certificates__file .pi__file{gap:16px}
    .sortSheet__info .pp-certificates__file .pi__file-name{overflow-wrap:anywhere}
  `;
  document.head.append(style);
  const setPayload=host=>{
    if(!host)return;
    host.dataset.infoType='certificates';
    host.dataset.infoTitle=cert.title;
    host.dataset.infoText='';
    host.dataset.infoHtml=cert.render(cert.data);
  };
  const open=host=>{
    if(!host||!host.__infoApp)return;
    const source=host._vnode?.component;const menu=source?.subTree?.component;
    if(!menu?.props)return;
    const instance=source?.subTree?.component?.subTree?.component||menu;
    const data=instance.props;
    const nextOptions=Object.assign({},data,{infoHtml:host.dataset.infoHtml||cert.render(cert.data),infoText:'',sheetTitle:cert.title});
    // Updating the actual SortMenu props opens that same mounted C3 ActionSheet.
    for(const [key,value] of Object.entries(nextOptions))if(key in data)menu.props[key]=value;
    menu.props.onUpdate?.('modelOpen',true);
    requestAnimationFrame(()=>{const textArea=host.querySelector('.sortSheet__info');if(textArea)textArea.innerHTML=host.dataset.infoHtml});
  };
  // Preserve the exact button click path into the product info's shared sheet.
  // Capture first so type/content is set before the original bubble event mounts it.
  document.addEventListener('click',event=>{
    if(!event.target.closest?.('.product-certificates__link'))return;
    const host=document.querySelector('#ppTop [data-info-mount]');if(!host)return;
    setPayload(host);requestAnimationFrame(()=>open(host));
  },true);
  // Existing drawer opener resets text fields from a .ch__infoSheet, and remove tabs
  // of other info types must not keep our body. Its close emits catalog:info-closed.
  document.addEventListener('catalog:info-closed',()=>{const host=document.querySelector('#ppTop [data-info-mount]');if(host){host.dataset.infoType='';host.dataset.infoHtml=''}},true);


})();

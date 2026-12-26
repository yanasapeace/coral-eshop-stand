(() => {
 'use strict';
 const summary=document.querySelector('[data-pdp-summary]');
 if(!summary)return;
 const {market,locale,referralReady,identityReady,toast,messageFor}=window.Neo;
 const {accountReferral,applyReferral}=window.NeoReferralLinks;
 const t=window.NeoI18n.t;
 const input=summary.querySelector('[data-product-quantity]');
 const stepper=input.closest('.neo-pdp-quantity');
 const quantityLabel=summary.querySelector('label[for="neo-pdp-quantity"]');
 const inCart=summary.querySelector('[data-pdp-cart-confirmed]');
 const cartDrawer=document.querySelector('[data-mini-cart]');
 const add=summary.querySelector('[data-pdp-add]');
 const addLabel=add.querySelector('[data-pdp-add-label]')||add;
 const minus=summary.querySelector('[data-pdp-step="-1"]');
 const plus=summary.querySelector('[data-pdp-step="1"]');
 const availability=summary.querySelector('[data-product-availability]');
 const orderUnavailable=summary.querySelector('[data-pdp-order-unavailable]');
 const status=summary.querySelector('[data-pdp-status]');
 const share=document.querySelector('[data-pdp-share-dialog]');
 const label=document.querySelector('[data-pdp-label-dialog]');
 const priceModes=[...summary.querySelectorAll('[data-pdp-price]')];
 const currentPrice=summary.querySelector('[data-pdp-current-price]');
 const cartPrice=summary.querySelector('[data-pdp-cart-price]');
 const prices=summary.querySelector('.neo-pdp-prices');
let saleEnded=summary.dataset.saleEnded==='true';
let sku=summary.dataset.currentSku,priceKind=summary.dataset.purchaseKind||'retail';
 let mode=priceKind,signedIn=summary.dataset.signedIn==='true',canPurchase=summary.dataset.canPurchase==='true';
 let stock=parseStock(summary.dataset.stock),pending=false,referral,shareReferral,shareLink,activeRelated;
 let resolveSharingAccount;
 const sharingAccountReady=new Promise(resolve=>{resolveSharingAccount=resolve;});
 let activeTrigger;
 const renderedRelated=new WeakMap(),watchedLabels=new WeakSet();

 function parseStock(value){
  const raw=String(value??'').trim();
  const number=Number(raw);
  return raw&&Number.isFinite(number)?Math.max(Math.floor(number),0):null;
 }
 const productTitle=()=>document.querySelector('#product-card__name_title')?.textContent||document.title;
 const carryReferral=url=>applyReferral(url,referral);
 function productLink(slug,code){
  const url=new URL('/shop/'+encodeURIComponent(slug)+'/',location.origin);
  for(const [name,value] of Object.entries({market,locale,offer:code}))if(value)url.searchParams.set(name,value);
  return carryReferral(url);
 }
 function updateRegistrationLink(){
  const url=carryReferral(new URL('/account/register',location.origin));
  const product=productLink(summary.dataset.pdpSlug,summary.dataset.pdpCode);
  url.searchParams.set('from',product.pathname+product.search);
  summary.querySelector('[data-pdp-join]').href=url.href;
 }
 function prepareLinks(){
  updateRegistrationLink();
  for(const link of document.querySelectorAll('[data-pdp-crumbs] a,[data-product-variants] a,[data-pdp-related] .productURL')){
   link.href=carryReferral(new URL(link.href)).href;
  }
 }
 referralReady?.then(value=>{
  if(value?.validated&&['token','code','member'].includes(value.kind))referral=value;
  prepareLinks();
 });
 function quantity(){
  return /^[1-9][0-9]{0,2}$/.test(input.value)?Number(input.value):null;
 }
 function setStatus(text){
  status.textContent=text;
  status.hidden=!text;
 }
 function cartLine(){
  const cart=window.NeoCommerce?.pdpCart?.();
  if(!cart||cart.current_group_id)return {ready:Boolean(cart),tracked:false,line:null};
  return {ready:true,tracked:true,line:cart.items.find(line=>line.sku_id===sku&&(line.recipient_id||'')===(cart.current_recipient_id||''))||null};
 }
 function update(){
  if(prices)prices.hidden=saleEnded;
  const invite=!saleEnded&&!signedIn&&mode==='club';
  const price=priceModes.find(choice=>choice.dataset.pdpPrice===mode);
  const priced=!saleEnded&&price?.dataset.priceAvailable==='true';
  const purchasePrice=signedIn&&cartPrice?priceModes.find(choice=>choice.dataset.pdpPrice===priceKind):price;
  const purchasePriced=!saleEnded&&purchasePrice?.dataset.priceAvailable==='true';
  if(currentPrice){
   const amount=priced?price.querySelector('strong').textContent.trim():'';
   if(currentPrice.textContent.trim()!==amount)currentPrice.textContent=amount;
   currentPrice.hidden=!priced;
  }
  if(cartPrice){
   const show=signedIn&&mode!==priceKind&&purchasePriced;
   const text=show?t('Price in your cart: {price}',{price:purchasePrice.querySelector('strong').textContent.trim()}):'';
   if(cartPrice.textContent!==text)cartPrice.textContent=text;
   cartPrice.hidden=!show;
  }
  const limit=Math.min(stock??0,999);
  const {ready,tracked,line}=cartLine();
  if(tracked)input.value=String(line?.quantity||1);
  const amount=quantity();
  const valid=amount!==null&&amount<=limit;
  for(const choice of priceModes){
   const active=choice.dataset.pdpPrice===mode;
   choice.classList.toggle('active',active);
   choice.setAttribute('aria-pressed',String(active));
   choice.disabled=saleEnded||pending||choice.dataset.priceAvailable!=='true'||(signedIn&&!cartPrice&&choice.dataset.pdpPrice!==priceKind);
  }
  summary.querySelector('[data-pdp-registration]').hidden=!invite;
  summary.querySelector('[data-pdp-purchase]').hidden=saleEnded||invite;
  const available=canPurchase&&purchasePriced&&!invite&&limit>0;
  input.disabled=pending||!available;
  input.setAttribute('aria-invalid',String(available&&!valid));
  minus.disabled=pending||!available||!valid||amount<=1;
  plus.disabled=pending||!available||!valid||amount>=limit;
  add.disabled=pending||!available||!valid;
  add.setAttribute('aria-busy',String(pending));
  addLabel.textContent=t(pending?'Updating…':'Add to cart');
  if(market==='north-america'){
   const show=tracked?Boolean(line):ready;
   if(stepper)stepper.hidden=!show;
   if(quantityLabel)quantityLabel.hidden=tracked||!show;
   if(inCart)inCart.hidden=!(tracked&&line);
   input.readOnly=tracked;
   if(cartDrawer&&!ready)add.disabled=true;
   add.hidden=tracked&&Boolean(line);
   if(tracked&&line&&!saleEnded){
    input.disabled=pending;
    input.removeAttribute('aria-invalid');
    minus.disabled=pending;
    plus.disabled=pending;
   }
  }
  if(orderUnavailable)orderUnavailable.hidden=saleEnded||available||invite;
  if(availability.hasAttribute('data-stock-state')){
   const state=saleEnded?'sale-ended':stock===null?'unknown':stock===0?'out-of-stock':!purchasePriced?'price-unavailable':!canPurchase&&!invite?'ordering-unavailable':'in-stock';
   if(availability.dataset.stockState!==state){
    availability.dataset.stockState=state;
    const message={
     'unknown':'Availability not confirmed',
     'sale-ended':'This item is no longer for sale.',
          'out-of-stock':'Not in stock',
     'price-unavailable':'Price unavailable for this option',
     'ordering-unavailable':'Ordering unavailable for this option',
     'in-stock':'In stock'
    };
    availability.textContent=t(message[state]);
   }
  }else{
   availability.textContent=t(stock===0?'Not in stock':'This option is temporarily unavailable for ordering.');
   availability.hidden=available||invite;
  }
 }
 function renderCrumbs(crumbs){
  const host=document.querySelector('[data-pdp-crumbs]');
  if(!host)return;
  for(const link of [...host.children].slice(1))link.remove();
  for(const crumb of crumbs||[]){
   const link=document.createElement('a');
   const url=new URL('/catalog/'+encodeURIComponent(crumb.slug)+'/',location.origin);
   url.search=new URLSearchParams({market,locale}).toString();
   link.href=carryReferral(url).href;
   link.textContent=window.NeoI18n.categoryLabel(crumb.title);
   host.append(link);
  }
 }
 function renderAmount(kind,amount,currency){
  const button=priceModes.find(node=>node.dataset.pdpPrice===kind);
  const price=button.querySelector(kind==='club'?'.OfferPriceClub':'.OfferPriceBase');
  const currencyLabel=button.querySelector('.product-card__price-currency');
  const available=amount!=null&&Number(amount)>0;
  price.textContent=available?window.NeoFavoritesModel.money(amount):'—';
  currencyLabel.textContent=currency||'';
  currencyLabel.hidden=!available;
  button.dataset.priceAvailable=String(available);
 }
 function apply(product,selected){
  if(sku!==selected.id){sku=selected.id;input.value='1';setStatus('');share.close();}
  summary.dataset.currentSku=sku||'';
  priceKind=product.price_kind||'retail';
  signedIn=!!product.signed_in;
  canPurchase=!!product.can_purchase;
  if((signedIn&&!cartPrice)||!(mode==='club'?selected.club_price:selected.price))mode=priceKind;
  saleEnded=selected.sale_ended===true;
  summary.dataset.saleEnded=String(saleEnded);
  stock=parseStock(selected.available);
  summary.dataset.pdpSlug=selected.slug||product.slug;
  summary.dataset.pdpCode=selected.code||'';
  add.dataset.sku=sku||'';
  renderAmount('retail',selected.price,selected.currency);
  renderAmount('club',selected.club_price,selected.currency);
  window.NeoCardLabels?.apply(summary,selected.document?.card);
  renderCrumbs(selected.breadcrumbs);
  const related=document.querySelector('[data-pdp-related-region]');
  if(related&&selected.related_html!==undefined&&renderedRelated.get(related)!==selected.related_html){
   renderedRelated.set(related,selected.related_html);
   related.innerHTML=selected.related_html;
  }
  prepareLinks();
  initializeDetails();
  update();
 }

 function showDialog(dialog,trigger){
  if(dialog.open)return;
  activeTrigger=trigger;
  dialog.showModal();
  dialog.querySelector('[data-pdp-close]')?.focus();
 }
 for(const dialog of [share,label]){
  dialog.querySelector('[data-pdp-close]').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>activeTrigger?.focus({preventScroll:true}));
 }
 async function outgoingReferral(){
  if(!signedIn&&!await identityReady)return referral;
  if(shareReferral)return shareReferral;
  let timer;
  try{
   await Promise.race([sharingAccountReady,new Promise(resolve=>{timer=setTimeout(resolve,8000);})]);
   return shareReferral;
  }finally{clearTimeout(timer);}
 }
 async function openShare(trigger){
  trigger.disabled=true;
  let selected;
  try{
   await referralReady;
   selected=await outgoingReferral();
   if(!selected&&(signedIn||await identityReady)){
    toast(t('Could not prepare your referral link. Try again.'));
    return;
   }
  }finally{trigger.disabled=false;}
  const link=applyReferral(productLink(summary.dataset.pdpSlug,summary.dataset.pdpCode),selected);
  shareLink=link.href;
  const destinations={
   x:new URL('https://twitter.com/intent/tweet'),
   telegram:new URL('https://t.me/share/url'),
   whatsapp:new URL('https://wa.me/'),
  };
  destinations.x.searchParams.set('url',shareLink);
  destinations.telegram.searchParams.set('url',shareLink);
  destinations.whatsapp.searchParams.set('text',shareLink);
  for(const link of share.querySelectorAll('[data-pdp-channel]'))link.href=destinations[link.dataset.pdpChannel].href;
  share.querySelector('[data-pdp-dialog-product]').textContent=productTitle();
  share.querySelector('[data-pdp-share-options]').hidden=false;
  share.querySelector('[data-pdp-qr-panel]').hidden=true;
  showDialog(share,trigger);
 }
 const qrImage=share.querySelector('[data-pdp-qr-image]');
 const qrError=share.querySelector('[data-pdp-qr-error]');
 qrImage.addEventListener('error',()=>{qrError.hidden=false;qrImage.hidden=true;});
 share.querySelector('[data-pdp-qr]').addEventListener('click',()=>{
  share.querySelector('[data-pdp-share-options]').hidden=true;
  share.querySelector('[data-pdp-qr-panel]').hidden=false;
  qrImage.hidden=false;
  qrError.hidden=true;
  qrImage.src='/_product-qr?'+new URLSearchParams({link:shareLink});
  share.querySelector('[data-pdp-close]').focus();
 });
 share.querySelector('[data-pdp-copy]').addEventListener('click',async()=>{
  try{
   await navigator.clipboard.writeText(shareLink);
   share.close();
   toast(t('Link copied.'));
  }catch{toast(t('Could not copy the link. You can copy it from the address bar.'));}
 });
 function updateRelated(){
  if(!activeRelated)return;
  const previous=activeRelated.parentElement.querySelector('[data-related-step="-1"]');
  const next=activeRelated.parentElement.querySelector('[data-related-step="1"]');
  previous.disabled=activeRelated.scrollLeft<2;
  next.disabled=activeRelated.scrollLeft+activeRelated.clientWidth>=activeRelated.scrollWidth-2;
 }
 const relatedResize=new ResizeObserver(updateRelated);
 function initializeDetails(){
  for(const table of document.querySelectorAll('.neo-pdp-information table')){
   if(table.parentElement.classList.contains('neo-pdp-table-scroll'))continue;
   const region=document.createElement('div');
   region.className='neo-pdp-table-scroll';
   region.tabIndex=0;
   region.setAttribute('role','region');
   region.setAttribute('aria-label',t('Product information'));
   table.before(region);
   region.append(table);
  }
  for(const image of document.querySelectorAll('#tab_composition img[src]')){
   if(watchedLabels.has(image)||image.closest('a,button'))continue;
   watchedLabels.add(image);
   const button=document.createElement('button');
   button.type='button';
   button.className='neo-pdp-label-zoom';
   button.setAttribute('aria-label',t('View product label'));
   image.before(button);
   button.append(image);
   button.onclick=()=>{
    const enlarged=label.querySelector('[data-pdp-label-image]');
    enlarged.src=image.src;
    enlarged.alt=image.alt||productTitle();
    showDialog(label,button);
   };
  }
  const list=document.querySelector('[data-pdp-related]:not([hidden]) [data-related-list]');
  if(list!==activeRelated){
   activeRelated?.removeEventListener('scroll',updateRelated);
   relatedResize.disconnect();
   activeRelated=list;
   if(list){list.addEventListener('scroll',updateRelated,{passive:true});relatedResize.observe(list);}
  }
  updateRelated();
 }
 document.addEventListener('click',event=>{
  const step=event.target.closest('[data-related-step]');
  if(step&&activeRelated)activeRelated.scrollBy({left:Number(step.dataset.relatedStep)*activeRelated.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 });
 summary.addEventListener('click',async event=>{
  const button=event.target.closest('button');
  if(!button||button.disabled)return;
  if(button.hasAttribute('data-pdp-share')){await openShare(button);return;}
  if(button.dataset.pdpPrice){mode=button.dataset.pdpPrice;setStatus('');update();return;}
  if(button.dataset.pdpStep){
   const {tracked,line}=cartLine();
   if(!tracked){input.value=String(quantity()+Number(button.dataset.pdpStep));setStatus('');update();return;}
   if(!line||pending)return;
   const requested=sku,next=line.quantity+Number(button.dataset.pdpStep);
   const available=window.NeoCommerce.availableForLine(line);
   if(next>999||(next>0&&available!==null&&next>available)){
    setStatus(t('Available quantity: {quantity}',{quantity:Math.min(available??999,999)}));
    return;
   }
   pending=true;
   setStatus('');
   update();
   try{await window.NeoCommerce.setPDPQuantity(line,next);}
   catch(error){
    if(sku===requested)setStatus(window.NeoCommerce.cartError(error));
   }finally{pending=false;update();if(sku===requested&&next===0&&!add.hidden&&!cartDrawer?.open)add.focus({preventScroll:true});}
   return;
  }
  if(button!==add||pending)return;
  const {tracked}=cartLine();
  const amount=tracked?1:quantity();
  if(saleEnded||!sku||amount===null||amount>Math.min(stock??0,999))return;
  const requested=sku;
  pending=true;
  setStatus('');
  update();
  try{
   await window.NeoCommerce.add(requested,amount,button);
   if(sku===requested&&!tracked)setStatus(t('Product added to cart'));
  }catch(error){
   if(sku===requested)setStatus(window.NeoCommerce?.cartError(error)||messageFor(error.message));
  }finally{
   pending=false;
   update();
  }
 });
 input.addEventListener('input',()=>{setStatus('');update();});
 window.NeoPDP={apply,productLink,applyCart:update,applyAccount(value){
  shareReferral=accountReferral(value,location.origin);
  if(value?.ready)resolveSharingAccount();
 }};
 prepareLinks();
 initializeDetails();
 update();
})();

(() => {
 'use strict';
 const t=window.NeoI18n.t;
 const gallery=document.querySelector('[data-gallery]');
 const dialog=document.querySelector('[data-photo-viewer]');
 if(!gallery||!dialog)return;

 const stage=dialog.querySelector('[data-photo-stage]');
 const photo=dialog.querySelector('[data-photo-image]');
 const thumbs=dialog.querySelector('[data-photo-thumbnails]');
 const position=dialog.querySelector('[data-photo-position]');
 const zoom=dialog.querySelector('[data-photo-zoom]');
 const previous=dialog.querySelector('[data-photo-prev]');
 const next=dialog.querySelector('[data-photo-next]');
 const close=dialog.querySelector('[data-photo-close]');
 const inlineRail=document.createElement('div');
 inlineRail.className='neo-pdp-gallery-rail';
 inlineRail.setAttribute('role','group');
 inlineRail.setAttribute('aria-label',t('Photo thumbnails'));
 const inlineThumbs=document.createElement('div');
 inlineThumbs.id='neo-pdp-photo-thumbnails';
 inlineThumbs.className='neo-pdp-gallery-thumbs';
 const inlinePrevious=railButton(previous,'Previous',-1);
 const inlineNext=railButton(next,'Next',1);
 inlineRail.append(inlinePrevious,inlineThumbs,inlineNext);
 gallery.after(inlineRail);
 inlineThumbs.addEventListener('scroll',updateRailButtons,{passive:true});
 new ResizeObserver(updateRailButtons).observe(inlineThumbs);

 let slides=[],selected=0,signature,view=null,gesture=null,suppressClick=false;
 let panX=0,panY=0,maxPanX=0,maxPanY=0;
 const photoLabel=index=>t('Photo {index} of {total}',{index:index+1,total:slides.length});

 function railButton(source,label,step){
  const button=source.cloneNode(true);
  button.className='neo-pdp-gallery-step';
  button.dataset.galleryStep=String(step);
  button.removeAttribute('data-photo-prev');
  button.removeAttribute('data-photo-next');
  button.setAttribute('aria-label',t(label));
  button.setAttribute('aria-controls',inlineThumbs.id);
  button.hidden=true;
  button.onclick=()=>{
   if(button.getAttribute('aria-disabled')==='true')return;
   const {flexDirection,direction}=getComputedStyle(inlineThumbs);
   const vertical=flexDirection==='column';
   const behavior=matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
   if(vertical)inlineThumbs.scrollBy({top:step*inlineThumbs.clientHeight,behavior});
   else inlineThumbs.scrollBy({left:step*inlineThumbs.clientWidth*(direction==='rtl'?-1:1),behavior});
  };
  return button;
 }

 function updateRailButtons(){
  const vertical=getComputedStyle(inlineThumbs).flexDirection==='column';
  // On phones the controls share the column with the track. Check against the
  // full column height so the buttons cannot create their own overflow.
  const capacity=vertical?parseFloat(getComputedStyle(inlineRail).maxHeight):inlineThumbs.clientWidth;
  const contentSize=vertical?inlineThumbs.scrollHeight:inlineThumbs.scrollWidth;
  inlinePrevious.hidden=inlineNext.hidden=contentSize<=capacity+1;
  const extent=vertical?inlineThumbs.scrollHeight-inlineThumbs.clientHeight:inlineThumbs.scrollWidth-inlineThumbs.clientWidth;
  const offset=vertical?inlineThumbs.scrollTop:Math.abs(inlineThumbs.scrollLeft);
  inlinePrevious.setAttribute('aria-disabled',String(offset<=1));
  inlineNext.setAttribute('aria-disabled',String(offset>=extent-1));
 }

 function fillThumbnails(strip,select){
  const buttons=slides.map((slide,index)=>{
   const button=document.createElement('button');
   button.className='neo-gallery-thumb';
   button.type='button';
   button.dataset.galleryThumb=String(index);
   button.setAttribute('aria-label',photoLabel(index));
   button.onclick=()=>select(index);
   const image=slide.querySelector('img').cloneNode();
   image.alt='';
   image.sizes='64px';
   image.loading='lazy';
   button.append(image);
   return button;
  });
  strip.replaceChildren(...buttons);
  strip.hidden=buttons.length<2;
 }

 function markThumbnail(strip,index){
  for(const [i,button] of Array.from(strip.children).entries()){
   button.classList.toggle('active',i===index);
   button.setAttribute('aria-pressed',String(i===index));
  }
 }

 function selectInline(index){
  selected=index;
  for(const [i,slide] of slides.entries())slide.hidden=i!==selected;
  markThumbnail(inlineThumbs,selected);
 }

 function setPan(x,y){
  panX=Math.max(-maxPanX,Math.min(maxPanX,x));
  panY=Math.max(-maxPanY,Math.min(maxPanY,y));
  stage.style.setProperty('--photo-pan-x',panX+'px');
  stage.style.setProperty('--photo-pan-y',panY+'px');
 }

 function updatePanLimits(){
  if(!view||!photo.naturalWidth||!photo.naturalHeight)return;
  const width=stage.clientWidth,height=stage.clientHeight;
  const fit=Math.min(width/photo.naturalWidth,height/photo.naturalHeight);
  maxPanX=Math.max(0,photo.naturalWidth*fit-width/2);
  maxPanY=Math.max(0,photo.naturalHeight*fit-height/2);
  setPan(panX,panY);
 }

 function panToPointer(event){
  const bounds=stage.getBoundingClientRect();
  setPan((1-2*(event.clientX-bounds.left)/bounds.width)*maxPanX,
   (1-2*(event.clientY-bounds.top)/bounds.height)*maxPanY);
 }

 function setZoom(enabled){
  stage.toggleAttribute('data-zoomed',enabled);
  const label=t(enabled?'Zoom out':'Zoom in');
  zoom.textContent=label;
  stage.setAttribute('aria-label',label);
  photo.sizes=enabled?'200vw':'(max-width:600px) 100vw, calc(100vw - 160px)';
  setPan(0,0);
  if(enabled)updatePanLimits();
 }

 function showFrame(index){
  if(!view||index<0||index>=slides.length)return;
  view.index=index;
  const image=slides[index].querySelector('img');
  setZoom(false);
  photo.srcset=image.srcset;
  photo.src=image.src;
  photo.alt=image.alt;
  position.textContent=photoLabel(index);
  previous.setAttribute('aria-disabled',String(index===0));
  next.setAttribute('aria-disabled',String(index===slides.length-1));
  markThumbnail(thumbs,index);
  if(!thumbs.hidden)thumbs.children[index].scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
 }

 function move(step){
  if(view)showFrame(view.index+step);
 }

 function open(slide){
  const index=slides.indexOf(slide);
  if(view||index<0)return;
  view={index,slide,left:window.scrollX,top:window.scrollY};
  dialog.querySelector('[data-photo-product]').textContent=document.querySelector('#product-card__name_title')?.textContent||'';
  fillThumbnails(thumbs,showFrame);
  previous.hidden=next.hidden=slides.length<2;
  dialog.showModal();
  showFrame(index);
  close.focus({preventScroll:true});
 }

 function refresh(){
  const images=Array.from(gallery.querySelectorAll('.neo-product-slide'));
  const nextSignature=JSON.stringify([gallery.dataset.photoSku,images.map(slide=>{
   const image=slide.querySelector('img');
   return [image.src,image.srcset];
  })]);
  if(nextSignature===signature)return;
  signature=nextSignature;
  dialog.close();
  slides=images;
  for(const [index,slide] of slides.entries()){
   slide.setAttribute('role','button');
   slide.setAttribute('tabindex','0');
   slide.setAttribute('aria-label',t('Open photo {index} of {total}',{index:index+1,total:slides.length}));
  }
  fillThumbnails(inlineThumbs,selectInline);
  inlineRail.hidden=inlineThumbs.hidden;
  inlineThumbs.scrollTo({left:0,top:0,behavior:'instant'});
  updateRailButtons();
  selectInline(0);
 }

 previous.onclick=()=>move(-1);
 next.onclick=()=>move(1);
 zoom.onclick=()=>setZoom(!stage.hasAttribute('data-zoomed'));
 stage.onclick=event=>{
  if(suppressClick&&event.detail!==0){suppressClick=false;return;}
  suppressClick=false;
  const enabled=!stage.hasAttribute('data-zoomed');
  setZoom(enabled);
  if(enabled&&event.detail!==0&&event.pointerType==='mouse')panToPointer(event);
 };
 close.onclick=()=>dialog.close();
 photo.addEventListener('load',updatePanLimits);
 new ResizeObserver(updatePanLimits).observe(stage);
 dialog.addEventListener('close',()=>{
  if(!view)return;
  const {slide,left,top}=view;
  view=gesture=null;
  suppressClick=false;
  const trigger=slide.isConnected&&!slide.hidden?slide:slides[selected];
  trigger?.focus({preventScroll:true});
  window.scrollTo({left,top,behavior:'instant'});
 });
 dialog.addEventListener('keydown',event=>{
  if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
  event.preventDefault();
  move(event.key==='ArrowLeft'?-1:1);
 });
 stage.addEventListener('pointerdown',event=>{
  if(!event.isPrimary||event.button!==0)return;
  suppressClick=false;
  if(event.pointerType==='mouse')return;
  gesture={id:event.pointerId,x:event.clientX,y:event.clientY,panX,panY};
  stage.setPointerCapture(event.pointerId);
 });
 stage.addEventListener('pointermove',event=>{
  if(!stage.hasAttribute('data-zoomed'))return;
  if(event.pointerType==='mouse')panToPointer(event);
  if(gesture?.id===event.pointerId){
   const dx=event.clientX-gesture.x,dy=event.clientY-gesture.y;
   if(Math.hypot(dx,dy)>8)gesture.moved=true;
   if(gesture.moved)setPan(gesture.panX+dx,gesture.panY+dy);
  }
 });
 stage.addEventListener('pointerup',event=>{
  if(gesture?.id!==event.pointerId)return;
  const dx=event.clientX-gesture.x,dy=event.clientY-gesture.y;
  const moved=gesture.moved||Math.hypot(dx,dy)>8;
  gesture=null;
  suppressClick=true;
  const zoomed=stage.hasAttribute('data-zoomed');
  if(!moved)setZoom(!zoomed);
  else if(!zoomed&&Math.abs(dx)>=45&&Math.abs(dx)>1.4*Math.abs(dy))move(dx<0?1:-1);
 });
 stage.addEventListener('pointercancel',()=>{gesture=null;});
 gallery.addEventListener('click',event=>{open(event.target.closest('.neo-product-slide'));});
 gallery.addEventListener('keydown',event=>{
  const slide=event.target.closest('.neo-product-slide');
  if(slide&&(event.key==='Enter'||event.key===' ')){
   event.preventDefault();
   open(slide);
  }
 });
 window.NeoGallery={refresh,close:()=>dialog.close()};
 refresh();
})();

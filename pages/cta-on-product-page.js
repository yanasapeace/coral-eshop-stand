// Real Vue/C3Button lives in the isolated <product-cta> custom-element shadow tree.
// This scroll controller only exposes that bar; it does not replace or draw the button.
const hero=document.getElementById('ppTop')
const header=document.getElementById('mpHead')
if (hero && header) {
  const bar=document.createElement('product-cta')
  bar.style.cssText='display:block;width:100%;height:100%;min-width:0'
  bar.setAttribute('name',hero.querySelector('.ptop__title')?.textContent.trim()||'Promarine Collagen Tripeptides')
  const host=document.createElement('section')
  host.className='cta-on-product-page'
  host.setAttribute('aria-label','Product actions')
  host.dataset.ctaState='hidden'
  host.style.cssText='position:fixed;left:0;right:0;top:105px;z-index:21;box-sizing:border-box;width:100%;height:72px;display:none;pointer-events:none;padding:0;background:rgb(var(--c3-st-content-background-color-info-surface));border-top:1px solid transparent;border-bottom:1px solid transparent'
  host.append(bar)
  // Make the floating row the hit target on its full 72px high surface.
  host.style.setProperty('pointer-events','none')
  bar.style.pointerEvents='inherit'
  const setClickable=visible=>{
    host.style.pointerEvents=visible?'auto':'none'
    bar.style.pointerEvents=visible?'auto':'none'
  }
  header.after(host)
  bar.addEventListener('product-cta-action',event=>host.dispatchEvent(new CustomEvent('product-cta-action',{detail:event.detail,bubbles:true})))
  const update=()=>{
    const hd=header.querySelector('iframe')?.contentDocument?.querySelector('.hd')
    const barBottom=hd?Math.max(0,hd.getBoundingClientRect().bottom):105
    const button=hero.querySelector('[data-pm-act="cart"],[data-ptop-add]')
    if(!button)return
    const height=window.innerWidth<=420?88:window.innerWidth<1024?64:72
    const visible=button.getBoundingClientRect().top<=barBottom+height
    /* The bar's own row keeps a 24 px inset beyond --page-pad, which put the button 24 px
       short of the sections' right line. Compensating that here lands the CTA on the line
       the product header and every section end on. */
    const pagePad=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--page-pad'))||100
    const gutter=Math.max(0, pagePad-24)
    host.style.setProperty('--page-pad',gutter+'px')
    host.style.top=(barBottom+(window.visualViewport?.offsetTop||0))+'px'
    host.style.height=height+'px'
    host.style.display=visible?'block':'none'
    setClickable(visible)
    host.style.borderTopColor=barBottom>16&&visible?'rgb(209, 216, 221)':'transparent'
    host.style.borderBottomColor=host.style.borderTopColor
    host.dataset.ctaState=visible?'shown':'hidden'
    const frame=header.querySelector('iframe')
    const initial=window.scrollY<=1
    frame.style.setProperty('position','relative','important')
    frame.style.setProperty('box-shadow',!visible&&!initial?'0 2px 8px rgba(4,8,13,.08), 0 2px 2px rgba(4,8,13,.08)':'none','important')
    // Match the other stand pages: the initial header ends in its regular line,
    // scrolling swaps that for the raised shadow, and the CTA hides the shadow.
    frame?.contentDocument?.querySelector('.hd')?.style.setProperty('box-shadow',initial?'inset 0 -1px 0 var(--line)':visible?'none':'','important')
    host.style.boxShadow='none'
  }
  addEventListener('scroll',update,{passive:true})
  addEventListener('resize',update,{passive:true})
  setInterval(update,350)
  update()
}

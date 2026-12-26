// Floating product CTA built only in its own custom-element shadow root.
// This does not load or change any page-wide component CSS.
import {Nc,gt,ef,ma,sf,rf,Icons} from './cta-primary.js'

const TAG='product-cta'
if (!customElements.get(TAG)) {
  Icons.add('cart-01',async()=>sf)
  Icons.add('edit-01',async()=>rf)
  customElements.define(TAG,class extends HTMLElement {
    connectedCallback() {
      if (this._app) return
      const root=this.attachShadow({mode:'open'})
      root.innerHTML=`<style>
        :host{display:block;box-sizing:border-box;width:100%;height:100%;font-family:Inter,sans-serif;color:#39444c}
        .row{display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:16px;width:100%;height:100%;padding:0 var(--page-pad);box-sizing:border-box}
        .title{min-width:0;flex:1;margin:0;font:600 20px/28px Inter,sans-serif;color:#39444c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .button{flex:0 0 auto;min-width:0;height:100%;display:flex;align-items:center}
        .button .c3-button{width:auto!important;height:40px!important;min-height:40px!important;box-sizing:border-box;padding:0 16px!important;border:0;border-radius:100px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:4px;color:white!important;background-color:rgb(var(--c3-st-action-background-color-primary-solid-normal))!important;font-family:Inter,sans-serif;font-size:14px;line-height:16px;font-weight:500}
        .button .c3-button__label{color:inherit;font:inherit;white-space:nowrap;overflow-wrap:normal;word-break:normal}
        /* 24px is a page gutter beyond the CTA button, not another button inset. */
        @media (width>=768px){.row{box-sizing:border-box;width:calc(100% - 24px)}.button{width:130px;justify-content:flex-end}}
        .button .c3-button>.c3-icon{display:inline-flex!important;width:24px!important;height:24px!important;flex:0 0 24px!important;align-items:center!important;justify-content:center!important;color:white!important;visibility:visible!important;opacity:1!important;overflow:visible!important}
        .button .c3-button>.c3-button__icon{order:0!important;margin:0!important;--c3-icon-width:24px;--c3-icon-height:24px}
        .button .c3-button>.c3-icon .c3-icon__icon{display:block!important;position:static!important;inset:auto!important;width:20px!important;height:20px!important;visibility:visible!important;opacity:1!important;overflow:visible!important;background-color:white!important;-webkit-mask-size:20px 20px!important;mask-size:20px 20px!important;background-size:20px 20px!important;background-position:center!important;background-repeat:no-repeat!important}
        .button .c3-button{overflow:visible!important}
        .button .c3-button .c3-button__icon .c3-image__content,.button .c3-button .c3-button__icon>img{display:none!important}
        .button .c3-button .c3-button__icon::before,.button .c3-button .c3-button__icon::after{display:none!important}
        .button .c3-button>.c3-button__label{order:1!important;margin:0!important;padding:0!important;display:inline-block!important}
        .button .c3-button>.c3-button__icon+.c3-button__label{padding-inline-start:0!important}
        .button .c3-button>*{pointer-events:none}
        .button .c3-button{cursor:pointer;pointer-events:auto}
        .button .c3-button:hover{background-color:rgb(var(--c3-st-action-background-color-primary-solid-hover))!important}
        .button .c3-button:active{background-color:rgb(var(--c3-st-action-background-color-primary-solid-active))!important}
        .button .c3-button:focus-visible{outline:2px solid rgb(var(--c3-st-action-background-color-primary-solid-normal));outline-offset:2px}
        @media (width<1024px){.row{padding:0 32px}}
        @media (width<768px){.row{padding:0 16px}.title{font:600 16px/24px Inter,sans-serif}}
        @media (width<=420px){.row{align-items:flex-start;gap:8px;padding:8px 16px}.title{font-size:15px;line-height:20px;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.button{width:auto;height:auto}.button .c3-button{width:auto!important;white-space:nowrap;padding-inline:12px!important;gap:2px;font-size:13px;line-height:16px}}
      </style><div class="row"><p class="title">Promarine Collagen Tripeptides</p></div>`
      const mount=root.querySelector('.button')||document.createElement('div')
      mount.className='button'
      root.querySelector('.row').append(mount)
      const app=Nc({render:()=>gt(ef,{name:this.getAttribute('name')||'Promarine Collagen Tripeptides'})})
      app.component('C3Button',ma)
      app.mount(mount)
      root.querySelector('.title').textContent=mount.querySelector('.product-cta__title')?.textContent||this.getAttribute('name')
      mount.querySelector('.product-cta__title')?.remove()
      // C3 Media registers the cartridge separately from the component's data URI.
      // Render the package's original cart glyph once the Vue button is in the DOM.
      const button=mount.querySelector('button.c3-button')
      // One native C3 icon slot, consistently on the left. The icon wrapper and
      // media background are separate C3 layers; hide any duplicate generated icon.
      if (button && typeof sf==='string') {
        const slot=button.querySelector('.c3-icon')
        const image=slot?.querySelector('.c3-icon__icon')
        if (slot) for(const extra of [...slot.querySelectorAll('*')]) if(extra!==image) extra.remove()
        if (image) {
          // C3 Media already paints the cart in the button's white foreground.
          // An additional manual background was layered underneath its SVG mask;
          // leave the package's white icon/mask intact and paint only it.
          image.style.setProperty('background-color','white','important')
          image.style.setProperty('background-image','none','important')
          image.setAttribute('aria-hidden','true')
        }
      }
      // Keep the actual C3Button (native label/icon/click/focus) and its primary states.
      this._app=app
    }
    disconnectedCallback(){this._app?.unmount();this._app=null}
  })
}

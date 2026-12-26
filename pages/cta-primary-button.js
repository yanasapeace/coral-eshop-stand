// Real Vue ProductCta and C3Button, mounted into the component's own ShadowRoot.
// The C3 stylesheet is rendered into this same root. No document-wide CSS is added.
import {Nc,gt,ef,ma,sf,rf,Icons} from './cta-primary.js'

while(!globalThis.__ctaNativeCSS) await new Promise(resolve=>setTimeout(resolve,10))
const TAG='product-cta'
if (!customElements.get(TAG)) {
  Icons.add('cart-01',async()=>sf)
  Icons.add('edit-01',async()=>rf)
  customElements.define(TAG,class extends HTMLElement {
    connectedCallback() {
      if (this._app) return
      const root=this.attachShadow({mode:'open'})
      const mount=document.createElement('div')
      root.append(mount)
      // Styles and C3 component live and inherit together in the custom element's tree.
      const css=document.createElement('style')
      css.dataset.cta='native'
      css.textContent=globalThis.__ctaNativeCSS || ''
      const app=Nc({render:()=>gt(ef,{name:this.getAttribute('name')||'Promarine Collagen Tripeptides'})})
      app.component('C3Button',ma)
      app.mount(mount)
      root.append(css)
      this._app=app
    }
    disconnectedCallback(){this._app?.unmount();this._app=null}
  })
}

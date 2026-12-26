// Real Vue ProductCta and C3Button, mounted into the component's own ShadowRoot.
// The C3 stylesheet is rendered into this same root. No document-wide CSS is added.
import {Nc,gt,ef,ma,sf,rf,Icons} from './cta-primary.js'

while(!globalThis.__ctaNativeCSS) await new Promise(resolve=>setTimeout(resolve,10))
const bar=document.querySelector('product-cta')
if (bar) {
  Icons.add('cart-01',async()=>sf)
  Icons.add('edit-01',async()=>rf)
  const app=Nc({render:()=>gt(ef,{name:bar.getAttribute('name')||'Promarine Collagen Tripeptides'})})
  app.component('C3Button',ma)
  const root=bar.shadowRoot || bar.attachShadow({mode:'open'})
  // C3 classes rely on the component container, not on document defaults/resets.
  // Render native Button and styles together in the product CTA's own shadow tree.
  const css=document.createElement('style')
  css.dataset.cta='native'
  css.textContent=globalThis.__ctaNativeCSS
  const mount=document.createElement('div')
  root.append(mount,css)
  app.mount(mount)
  delete globalThis.__ctaNativeCSS
  window.dispatchEvent(new Event('product-cta-ready'))
}

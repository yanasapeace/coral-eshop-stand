// The real Vue ProductCta and the installed C3Button live inside the subheader.
// The native @coralclub/c3 stylesheet stays attached to this component's ShadowRoot.
import {Nc,gt,ef,ma,sf,rf,Icons} from './cta-primary.js'

const host=globalThis.__ctaFloatingMount
if (host) {
  Icons.add('cart-01',async()=>sf)
  Icons.add('edit-01',async()=>rf)
  const app=Nc({render:()=>gt(ef,{name:host.getAttribute('name')||'Promarine Collagen Tripeptides'})})
  app.component('C3Button',ma)
  host.textContent=''
  app.mount(host)
  globalThis.__ctaFloatingCSS+='\n'+root.querySelector('style')?.textContent
  // This host is the product CTA's inner shadow root. The stylesheet belongs here,
  // not on the product-cta node that Vue owns.
  const css=document.createElement('style')
  css.dataset.cta='native'
  css.textContent=globalThis.__ctaFloatingCSS
  host.closest('.cta-on-product-page').shadowRoot.append(css)
  delete globalThis.__ctaFloatingCSS
}

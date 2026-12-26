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
  // Vue mounts directly on the product-cta node. Keep this stylesheet inside its
  // component ShadowRoot, not on the parent section (where element selectors miss it).
  const css=document.createElement('style')
  css.dataset.cta='native'
  css.textContent=globalThis.__ctaFloatingCSS
  host.append(css)
  delete globalThis.__ctaFloatingCSS
}

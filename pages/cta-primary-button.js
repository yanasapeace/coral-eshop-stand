// Self-contained native C3Button in Vue's component ShadowRoot. No page-level CSS.
import {Nc,gt,ef,ma,sf,rf,Icons} from './cta-primary.js'
const host=globalThis.__ctaFloatingMount
if (host) {
  Icons.add('cart-01',async()=>sf)
  Icons.add('edit-01',async()=>rf)
  const name=host.getAttribute('name')||'Promarine Collagen Tripeptides'
  const app=Nc({render:()=>gt(ef,{name})})
  app.component('C3Button',ma)
  host.textContent=''
  app.mount(host)
  // Vue sets render root = host. Add its real component rules to that same root,
  // not document.head and not the parent CTA section. getComputedStyle earlier used
  // a destroyed WebComponent shadow boundary, not this live Vue root.
  const css=document.createElement('style')
  css.dataset.cta='native'
  css.textContent=':where(.c3-main,.c3-main *){display:revert;box-sizing:border-box}\n'+globalThis.__ctaNativeCSS
  const bar=host.shadowRoot
  bar.append(css)
  delete globalThis.__ctaNativeCSS
}

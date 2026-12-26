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
  // The native C3 sheet has to be attached after Vue fills its ShadowRoot; adding
  // a style before mount makes Vue treat it as a vnode and clear it.
  const shell=host.getRootNode()
  const widgetCss=shell.querySelector('style')?.textContent
  app.mount(host)
  const css=document.createElement('style')
  css.dataset.cta='native'
  css.textContent=`:where(.c3-main,.c3-main *){display:revert;box-sizing:border-box}\n`+(widgetCss||'')+'\n'+globalThis.__ctaFloatingCSS
  shell.append(css)
  delete globalThis.__ctaFloatingCSS
}

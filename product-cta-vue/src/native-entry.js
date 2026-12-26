// The subheader is a real Vue ProductCta with installed C3Button. Styles are in
// this component's ShadowRoot (the native CSS from @coralclub/c3, not a re-skin).
import { createApp, h } from 'vue'
import { C3Button } from '@coralclub/c3/C3Button'
import { Icons } from '@dxtmisha/functional'
import ProductCta from './ProductCta.vue'
import cart from '@coralclub/c3/dist/media/icons/cart-01.svg.js'
import edit from '@coralclub/c3/dist/media/icons/edit-01.svg.js'

const host=globalThis.__ctaFloatingMount
if (host) {
  Icons.add('cart-01',async()=>cart)
  Icons.add('edit-01',async()=>edit)
  const app=createApp({render:()=>h(ProductCta,{
    name:host.getAttribute('name')||'Promarine Collagen Tripeptides',
  })})
  app.component('C3Button',C3Button)
  const root=host.getRootNode()
  host.textContent=''
  app.mount(host)
  // Vue empties its mount container during mount, so the style is installed
  // immediately after. It's attached to the Vue root itself, not the page.
  const css=document.createElement('style')
  css.dataset.cta='native'
  css.textContent=globalThis.__ctaFloatingCSS
  // The actual Vue component renders into this node's own shadow root.
  host.shadowRoot.append(css)
  delete globalThis.__ctaFloatingCSS
}

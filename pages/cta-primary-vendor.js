// Native C3Button from the original Vue CTA. The component handles color/palette,
// size, hover/focus, and icon; this page script only positions the floating bar.
import { createApp, h } from './cta-primary-vendor.js'
import ProductCta from './cta-primary-component.mjs'
import { C3Button } from './cta-primary-c3.js'
import { Icons } from './cta-primary-icons.js'

if (!customElements.get('product-cta')) {
  for (const [name, load] of Object.entries({
    'cart-01': () => import('./cta-primary-cart.js'),
    'edit-01': () => import('./cta-primary-edit.js'),
  })) Icons.add(name, load)

  customElements.define('product-cta', class extends HTMLElement {
    connectedCallback() {
      if (this.__app) return
      const state = { name: this.getAttribute('name') || undefined, action: this.getAttribute('action') || 'cart', hidden: this.hasAttribute('hidden') }
      const app = createApp({ render: () => h(ProductCta, state) })
      app.component('C3Button', C3Button)
      this.__app = app.mount(this.attachShadow({ mode: 'open' }))
    }
    disconnectedCallback() { this.__app?.unmount(); this.__app = null }
  })
}

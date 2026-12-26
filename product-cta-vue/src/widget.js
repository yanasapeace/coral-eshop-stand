import { createApp, h, reactive, nextTick } from 'vue'
import '@coralclub/c3/style.css'
import { C3Button } from '@coralclub/c3/C3Button'
import { c3MakeIcons } from './icons.js'
import ProductCta from './ProductCta.vue'

// One auto-registering adapter for plain HTML pages; Vue/Gitlab consumers can import SFCs instead.
const TAG = 'product-cta'

if (customElements.get(TAG) === undefined) {
  c3MakeIcons()
  customElements.define(TAG, class extends HTMLElement {
    connectedCallback() {
      if (this.__app) return
      const read = () => ({
        name: this.getAttribute('name') || undefined,
        action: this.getAttribute('action') || 'cart',
        hidden: this.hasAttribute('hidden'),
      })
      const state = reactive(read())
      const app = createApp({
        components: { C3Button },
        setup: () => () => h(ProductCta, {
          ...state,
          onAction: event => this.dispatchEvent(new CustomEvent('product-cta-action', { detail: { action: state.action, originalEvent: event }, bubbles: true, composed: true })),
        }),
      })
      const root = this.attachShadow({ mode: 'open' })
      const style = document.createElement('style')
      style.textContent = ':host{display:block;min-width:0;max-width:100%}:host([hidden]){display:none}'
      const mount = root.appendChild(document.createElement('div'))
      root.append(style)
      app.mount(mount)
      this.__app = app
      this.__observer = new MutationObserver(() => {
        Object.assign(state, read())
        nextTick().then(() => { if (state.hidden && document.activeElement === this) this.shadowRoot.querySelector('button')?.focus() })
      })
      this.__observer.observe(this, { attributes: true, attributeFilter: ['name', 'action', 'hidden'] })
    }
    disconnectedCallback() { this.__observer?.disconnect(); this.__observer = null; this.__app?.unmount(); this.__app = null }
  })
}

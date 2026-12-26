<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import ProductCta from './ProductCta.vue'
import MobileAttachment from './MobileAttachment.vue'

const frames = [
  { width: 1440, caption: 'Desktop · 1440' },
  { width: 1024, caption: 'Desktop · 1024' },
  { width: 768, caption: 'Tablet · 768' },
  { width: 375, caption: 'Mobile · 375' },
  { width: 360, caption: 'Mobile · 360' },
  { width: 320, caption: 'Mobile · 320' },
]
const action = ref('cart')
const visible = ref(true)
const name = ref('Collagen Promarine Tripeptides Glow from Within')
const count = ref(0)
const attachmentOpen = ref(false)
const width = ref(1440)
const viewportWidth = ref(innerWidth)
const syncViewport = () => { viewportWidth.value = innerWidth }
onMounted(() => addEventListener('resize', syncViewport))
onBeforeUnmount(() => removeEventListener('resize', syncViewport))
</script>

<template>
  <main class="cta-stand c3-main">
    <h1>CTA Floating</h1>
    <p class="cta-stand__lead">Product page · Collagen Promarine · RFD Product Page ES 2.0</p>
    <div class="cta-stand__controls">
      <label>Action <select v-model="action"><option value="cart">Add to cart</option><option value="register">Register</option></select></label>
      <label><input v-model="visible" type="checkbox"> Visible</label>
    </div>
    <div class="cta-stand__stage" :style="{ width: `${width}px` }">
      <div class="cta-stand__meta">
        <span>Bar · {{ width }} px</span><small>Viewport · {{ viewportWidth }} px</small>
      </div>
      <ProductCta :name="name" :action="action" :hidden="!visible" @action="count++" />
    </div>
    <nav class="cta-stand__previews" aria-label="Preview width">
      <button v-for="frame in frames" :key="frame.width" type="button" :aria-pressed="frame.width === width" @click="width = frame.width">{{ frame.caption }}</button>
    </nav>
    <span class="cta-stand__event c3-font--body--md" role="status" aria-live="polite">{{ count ? `Preview event: ${action} (${count})` : 'Preview event only. No cart or order is changed.' }}</span>
    <details class="cta-stand__attachment">
      <summary class="c3-font--heading--lg">Mobile attachment <small>Demo</small></summary>
      <p>Action Sheet (11786:103744). Above is CTA Floating itself. This optional demonstration uses sample catalog glyphs and menu labels; the approved menu is separate.</p>
      <MobileAttachment v-model:open="attachmentOpen" presentation="mobile" @demo="() => {}" />
    </details>
  </main>
</template>

<style>
.cta-stand { max-width: 1600px; margin: auto; padding: 24px 24px 64px; }
.cta-stand__lead { color: rgb(var(--c3-st-content-foreground-color-neutral-secondary)); }
.cta-stand__controls { display: flex; flex-wrap: wrap; gap: var(--c3-st-global-distance-space-inline-4xl); margin-block: var(--c3-st-global-distance-space-stack-3xl) var(--c3-st-global-distance-space-stack-3xl); }
.cta-stand__controls select { font: inherit; margin-inline-start: var(--c3-st-global-distance-space-inline-sm); }
.cta-stand__stage { max-width: 100%; margin-block-end: var(--c3-st-global-distance-space-stack-2xl); min-width: 0; overflow-x: clip; }
.cta-stand__stage > .product-cta { box-sizing: border-box; }
.cta-stand__meta { display: flex; flex-wrap: wrap; gap: var(--c3-st-global-distance-space-inline-xl); justify-content: space-between; margin-block-end: var(--c3-st-global-distance-space-stack-lg); color: rgb(var(--c3-st-content-foreground-color-neutral-secondary)); }
.cta-stand__previews { display: flex; flex-wrap: wrap; gap: var(--c3-st-global-distance-space-inline-sm); margin-block-end: var(--c3-st-global-distance-space-stack-3xl); }
.cta-stand__event { color: rgb(var(--c3-st-content-foreground-color-neutral-secondary)); }
.cta-stand__attachment { max-width: 1024px; margin-block-start: var(--c3-st-global-distance-space-stack-3xl); }
.cta-stand__attachment summary { cursor: pointer; padding-block-start: var(--c3-st-global-distance-space-inset-sm); padding-block-end: var(--c3-st-global-distance-space-inset-2xl); }
.cta-stand__attachment summary small { margin-inline-start: var(--c3-st-global-distance-space-inline-md); color: rgb(var(--c3-st-content-foreground-color-neutral-secondary)); }
.cta-stand__attachment p { color: rgb(var(--c3-st-content-foreground-color-neutral-secondary)); max-width: 65ch; }
</style>

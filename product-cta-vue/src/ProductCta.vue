<script setup>
import { C3Icon } from '@coralclub/c3/C3Icon'
/** CTA Floating · RFD Product Page ES 2.0, 11786:103732.
 * Container breakpoints: desktop 1024+, tablet 768–1023, mobile <768.
 * cart/register is owned by the host, just as open is in the other stand widgets.
 * The host must register C3Button (the public Add to cart placement) and icons before mounting.
 */
const props = defineProps({
  name: { type: String, default: 'Collagen Promarine Tripeptides Glow from Within' },
  action: { type: String, default: 'cart', validator: value => ['cart', 'register'].includes(value) },
  hidden: { type: Boolean, default: false },
})
const emit = defineEmits(['action'])
</script>

<template>
  <aside class="product-cta c3-main" :hidden="props.hidden" aria-label="Product actions">
    <div class="product-cta__row">
      <p class="product-cta__title c3-font--heading--md">{{ props.name }}</p>
      <button type="button" class="product-cta__button c3-button c3-button--size--sm c3-button--primary c3-button--roundedFull c3-palette c3-palette--positive" @click="emit('action', $event)">
        <C3Icon :icon="props.action === 'cart' ? 'cart-01' : 'edit-01'" size="sm" />
        <span class="product-cta__label c3-font--label--md"><slot name="action" :action="props.action">{{ props.action === 'cart' ? 'Add to cart' : 'Register' }}</slot></span>
      </button>
    </div>
  </aside>
</template>

<style lang="scss" src="./styles/product-cta.scss"></style>

<script setup>
import { onMounted, ref, watch, onBeforeUnmount } from 'vue'
import { C3Button } from '@coralclub/c3/C3Button'
import AttachedActionSheet from './AttachedActionSheet.js'

const props = defineProps({
  open: { type: Boolean, default: false },
  presentation: { type: String, default: 'auto', validator: value => ['auto', 'desktop', 'tablet', 'mobile'].includes(value) },
})
const emit = defineEmits(['update:open', 'demo'])
const peek = ref(props.presentation !== 'desktop')
const root = ref(null)
const width = ref(0)
let observer
onMounted(() => {
  observer = new ResizeObserver(([entry]) => { width.value = entry.contentRect.width })
  observer.observe(root.value)
})
onBeforeUnmount(() => { observer?.disconnect() })
watch(() => props.presentation, value => { peek.value = value !== 'desktop' })
function toggle() { peek.value = !peek.value }
// Purpose names are a demo; the page passes real app menu entries to the slot.
const rows = [
  { label: 'Share', icon: 'share-01' },
  { label: 'Copy link', icon: 'copy' },
  { label: 'Favorite', icon: 'heart' },
]
const close = () => { peek.value = false; emit('update:open', false) }
</script>

<template>
  <div ref="root" class="cta-mobile c3-main" :class="{ 'cta-mobile--compact': width < 375 }" :data-device="width < 768 ? 'Mobile' : 'Tablet'">
    <button id="mobile-cta-show" type="button" class="cta-mobile__toggle" :aria-expanded="peek" aria-controls="mobile-cta-sheet" @click="toggle">
      {{ peek ? 'Hide mobile attachment' : 'Show mobile attachment' }}
    </button>
    <div class="cta-mobile__stage" :hidden="!peek">
      <div class="cta-mobile__dock">
    <AttachedActionSheet v-model:open="peek" width="lg" @update:open="value => { if (value) peek = true }" aria-label="Collagen Promarine options">
          <template #title>
            <div class="cta-mobile__header">
              <C3Button class="cta-mobile__menu" ghost icon="maximize" size="sm" icon-only rounded-full aria-label="Open product menu" />
              <p class="cta-mobile__name c3-font--heading--lg">Collagen Promarine Tripeptides Glow from Within</p>
              <C3Button class="cta-mobile__close" ghost icon="x-md" size="sm" icon-only rounded-full aria-label="Close product options" @click="close" />
            </div>
          </template>
          <div class="cta-mobile__options">
            <div class="cta-mobile__list">
              <C3Button v-for="row in rows" :key="row.label" class="cta-mobile__option" ghost rounded-full :icon="row.icon" :label="row.label" @click="emit('demo', row.label)" />
            </div>
            <C3Button class="cta-mobile__register" primary rounded-full label="Register" icon="edit-01" @click="emit('demo', 'Register')" />
          </div>
        </AttachedActionSheet>
        <div class="cta-mobile__grabber" aria-hidden="true" />
        <div class="cta-mobile__footer" />
      </div>
    </div>
  </div>
</template>

<style lang="scss">


.cta-mobile {
  box-sizing: border-box;
  width: min(100%, var(--c3-ot-dimension-3750));
  max-width: 100%;
  margin-inline: auto;
  border: var(--c3-st-global-lineWidth-size-xs) solid rgb(var(--c3-st-interaction-border-color-neutral-normal));
  border-radius: var(--c3-st-selectable-borderRadius-size-md);
  overflow: hidden;
  background-color: rgb(var(--c3-st-content-background-color-default-solid-normal));
  color: rgb(var(--c3-st-content-foreground-color-neutral-primary));

  &__toggle {
    width: 100%;
    padding: var(--c3-st-global-distance-space-inset-xl);
    border: 0;
    border-bottom: var(--c3-st-global-lineWidth-size-xs) solid rgb(var(--c3-st-interaction-border-color-neutral-normal));
    background-color: rgb(var(--c3-st-action-background-color-neutral-subtle-normal));
    color: rgb(var(--c3-st-content-foreground-color-neutral-primary));
    cursor: pointer;

    &:focus-visible { outline: var(--c3-st-outline-width) solid rgb(var(--c3-st-interaction-border-color-neutral-focus)); outline-offset: calc(0px - var(--c3-st-outline-width)); }
  }

  &__stage {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    min-height: 158px;
    padding-block-start: var(--c3-st-global-distance-space-stack-4xl);
    background-color: rgb(var(--c3-st-content-background-color-neutral-surface));
  }

  &__dock { position: relative; display: flex; flex-direction: column; width: 100%; }

  // C3ActionSheet is attached to the dock; only the bottom edge is flush.
  .c3-actionSheet {
    position: relative;
    align-self: stretch;
    inset: auto;
    width: 100%;
    max-height: none;
    overflow: visible;
    border-start-start-radius: var(--c3-st-selectable-borderRadius-size-lg);
    border-start-end-radius: var(--c3-st-selectable-borderRadius-size-lg);
    --c3-window-background-color: var(--c3-st-content-background-color-default-solid-normal);
    --c3-window-paddingX: 0px;
    --c3-window-paddingY: 0px;
  }

  .c3-actionSheet__title { padding: 0; }

  .c3-actionSheet__body { padding: var(--c3-st-global-distance-space-inset-2xl); }

  .c3-actionSheet__footer { margin: var(--c3-st-global-distance-space-stack-2xl); }

  &__header {
    display: flex;
    align-items: flex-start;
    gap: var(--c3-st-global-distance-space-inline-md);
    padding: var(--c3-st-global-distance-space-inset-2xl) var(--c3-st-layout-paddingX) var(--c3-st-global-distance-space-inset-2xl);
  }

  &__name {
    flex: 1;
    min-width: 0;
    margin: 0;
    padding-block-start: var(--c3-st-global-distance-space-inset-xs);
  }

  &__options { display: flex; flex-direction: column; gap: var(--c3-st-global-distance-space-stack-xl); }

  &__list {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: var(--c3-st-global-distance-space-stack-sm);
    padding: var(--c3-st-global-distance-space-inset-sm);
    border-radius: var(--c3-st-selectable-borderRadius-size-xl);
    background-color: rgb(var(--c3-st-content-background-color-default-solid-normal));
  }

  &__option.c3-button { justify-content: flex-start; text-align: start; }
  &__register.c3-button, &__body.c3-button { width: 100%; }

  &__grabber {
    width: var(--c3-ot-dimension-500);
    height: var(--c3-ot-dimension-25);
    margin: var(--c3-st-global-distance-space-stack-sm) auto;
    border-radius: var(--c3-st-selectable-borderRadius-size-xs);
    background-color: rgb(var(--c3-st-content-foreground-color-neutral-secondary));
  }

  &__footer { padding: 0 0 10px; }

  &--compact &__header, &--compact .c3-actionSheet__body, &--compact .c3-actionSheet__footer { padding-inline: var(--c3-st-global-distance-space-inset-2xl); }
}
</style>

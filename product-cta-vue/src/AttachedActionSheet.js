/**
 * An attached action sheet for the product CTA. Reuses C3ActionSheet's slot
 * contract and Window positioning; no extra modal component or own icon set.
 * The parent controls `open`, the sheet reports `update:open`.
 */
import { defineComponent, h } from 'vue'
import C3ActionSheet from '@coralclub/c3/dist/components/Ui/ActionSheet/C3ActionSheet.vue.js'

export default defineComponent({
  name: 'AttachedActionSheet',
  inheritAttrs: false,
  props: { open: { type: Boolean, default: false } },
  emits: ['update:open'],
  setup(props, { attrs, slots, emit }) {
    return () => h(C3ActionSheet, {
      ...attrs,
      open: true,
      autoClose: false,
      embedded: true,
      inert: false,
      adaptive: 'static',
      role: 'region',
      barsHide: true,
      actionsHide: true,
      disableFocusReturn: true,
      windowAttrs: { transform: 'none', transition: 'none' },
      onWindow: ({ open }) => emit('update:open', open),
    }, {
      default: () => h('div', { class: 'c3-actionSheet__body' }, slots.default?.()),
      footer: () => h('div', { class: 'c3-actionSheet__footer' }, slots.footer?.()),
    })
  },
})

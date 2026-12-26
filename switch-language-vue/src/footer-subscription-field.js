import { defineComponent, h, ref } from 'vue'
// The shared Footer's C3Input renderer cannot resolve its internal
// InputDesign factory in the published bundle, leaving <div class="ft__form"/>
// empty. The same public C3Field with native email input keeps the original
// form class, validation, model and submit button from the Footer component.
export const SubscriptionField = defineComponent({
  name: 'SubscriptionField',
  inheritAttrs: false,
  props: ['modelValue', 'fieldAttrs'],
  emits: ['update:modelValue', 'input'],
  setup(props, { attrs, emit }) {
    const filled = ref(Boolean(props.modelValue))
    return () => h('div', {
      ...attrs,
      class: ['c3-field', 'c3-field--classic', `c3-field--size--${props.fieldAttrs?.size || 'md'}`, 'c3-input__field'],
      'data-region-subscription-input': '',
    }, [h('span', { class: 'c3-field__body' }, [h('input', {
      class: 'c3-field__body__input',
      type: attrs.type || 'email', placeholder: attrs.placeholder,
      autocomplete: 'email', 'aria-label': attrs['aria-label'], name: 'email',
      spellcheck: false, inputmode: 'email', required: true,
      ...(props.fieldAttrs?.required === false ? { required: false } : {}),
      value: props.modelValue,
      onInput: event => { emit('update:modelValue', event.target.value); emit('input', event.target.value) },
      onFocus: () => { filled.value = true }, onBlur: () => { filled.value = Boolean(props.modelValue) },
    })]), h('span', { class: 'c3-field__body__border' })])
  },
})

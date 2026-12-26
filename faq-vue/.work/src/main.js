import { createApp, h, ref, nextTick, reactive } from 'vue'
import { c3MakeIcons } from '@coralclub/c3/dist/library/media.js'
import { C3Accordion } from '@coralclub/c3/dist/components/Ui/Accordion/index.js'
// Register the full standard media icon catalogue before mounting any C3 icons.
c3MakeIcons()
import items from './faq-data.js'

// C3Accordion and C3Cell provide the native accessible disclosure, typography and spacing.
// The parent owns the open state: `open` can be one index, an array of indices or null.
const FaqItems = {
  name: 'FaqItems',
  props: {
    items: { type: Array, default: () => items },
    open: { type: null, default: null }
  },
  emits: ['update:open'],
  setup(props, { emit }) {
    const isOpen = i => Array.isArray(props.open) ? props.open.includes(i) : props.open === i
    function toggle(i) {
      const value = Array.isArray(props.open)
        ? (isOpen(i) ? props.open.filter(x => x !== i) : [...props.open, i])
        : (isOpen(i) ? null : i)
      emit('update:open', value)
    }
    return () => h('div', { class: 'faq-items' }, props.items.map((item, i) => h('div', { key:item.id, class:'faq-items__row', 'data-faq-row':'' }, [h(C3Accordion, {
      label: item.question, open: isOpen(i), iconArrowDown: 'chevron-down',
      cellAttrs: { class: 'faq-items__cell' },
      'onUpdate:open': value => { if (value !== isOpen(i)) toggle(i) },
      labelAttrs: { class: 'c3-font--body--sm' },
      descriptionAttrs: { class: 'c3-font--body--md' }
    }, {
      default: () => h('div', { class: 'faq-items__answer' }, h('p', { class: 'faq-items__copy c3-font--body--md' }, item.answer))
    })])))
  }
}

// Exposed for the stand and host applications; the markup in /pages pulls the compiled module.
export { FaqItems, items }

// A tiny adapter for declarative <faq-items> elements on the product page.
if (document.querySelector('faq-items')) {
  document.querySelectorAll('faq-items').forEach(root => {
    const suppliedItems = JSON.parse(root.dataset.items || 'null')
    const app = createApp({
      setup() {
        const open = ref(null)
        return () => h(FaqItems, { items: suppliedItems, open:open.value, 'onUpdate:open':v => { open.value=v } })
      }
    })
    app.mount(root)
  })
}

// The stand's own interactive example (two independent instances, folded and expanded).
const show = theme => Object.assign(document.createElement('div'), {
  className: 'faq-items-demo', innerHTML:`
    <p class="faq-items-demo__label">${theme==='expanded'?'One item open':'Accordion — all items collapsed'}</p><faq-items></faq-items>`})
for (const [id,theme] of [['faqItemsDemo','allClosed'],['faqItemsOpened','expanded']]) {
  const host=document.getElementById(id)
  if(!host)continue
  const el=show(theme);const marker=el
  host.append(marker)
  el.dataset.theme=theme
  if(theme==='expanded') el.dataset.open='true'
  if(!document.getElementById('faq-demo-styles')) {
    const style=document.createElement('style');style.id='faq-demo-styles'
    style.textContent='.faq-items-demo__label{margin:0 0 12px;color:rgb(var(--c3-st-content-foreground-color-neutral-secondary))}';document.head.append(style)
  }
  const app=createApp({setup(){const state=reactive({open:theme==='expanded'?0:null}); return ()=>h(FaqItems,{open:state.open,'onUpdate:open':v=>{state.open=v}})}})
  app.mount(el.querySelector('faq-items'))
}

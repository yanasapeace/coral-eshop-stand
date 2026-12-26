import { createApp, h, ref } from 'vue'
import { c3MakeIcons } from '@coralclub/c3/dist/library/media.js'
import { C3Chip } from '@coralclub/c3/dist/components/Ui/Chip/index.js'
import queries from './queries.js'

c3MakeIcons()

// The parent owns the selected query. `multiple` permits several chips to be toggled at once.
export const RelatedQueries = {
  name:'RelatedQueries',
  props:{ options:{type:Array,default:()=>queries}, modelValue:{type:Array,default:()=>[]}, multiple:{type:Boolean,default:true} },
  emits:['update:modelValue'],
  setup(props, {emit}) {
    const select = value => {
      const current = props.modelValue || []
      emit('update:modelValue', props.multiple ? current.includes(value) ? current.filter(x=>x!==value) : [...current,value] : current.includes(value) ? [] : [value])
    }
    return () => h('div', {class:'related-queries', role:'group', 'aria-label':'Related queries'}, props.options.map(option=>{
      const value=typeof option==='object' ? option.value : option
      const label=typeof option==='string' ? option : option.label
      const active=(props.modelValue || []).includes(value)
      return h('span', {key:value,class:'related-queries-mount'}, [h(C3Chip, { label, outlined:true, solid:false, size:'md', round:true, palette:'neutral', selected:active, 'aria-pressed':String(active), onClick:()=>select(value) })])
    }))

  }
}

// Reusable web-component entry for the one-column product Section.
if (customElements.get('related-queries') === undefined) {
  customElements.define('related-queries', class extends HTMLElement {
    connectedCallback() {
      if (this.__app) return
      const options=JSON.parse(this.dataset.options || 'null')
      const multiple=this.dataset.multiple !== 'false'
      const app=createApp({setup(){const selected=ref([]);return ()=>h(RelatedQueries,{options,multiple,modelValue:selected.value,'onUpdate:modelValue':v=>{selected.value=v}})}})
      app.mount(this)
      this.__app=app
    }
    disconnectedCallback() { this.__app?.unmount(); this.__app=null }
  })
}

for(const [id,multiple] of [['relatedQueriesDemo',true],['relatedQueriesSingle',false]]) {
  const host=document.getElementById(id)
  if(!host)continue
  const el=document.createElement('div');el.className='related-queries-demo';el.dataset.mode=multiple?'multi':'single';host.append(el)
  if(!document.getElementById('related-queries-demo-style')) {
    const style=document.createElement('style');style.id='related-queries-demo-style';style.textContent='.related-queries-demo__label{margin:0 0 12px;color:rgb(var(--c3-st-content-foreground-color-neutral-secondary))}.related-queries-demo .related-queries{display:flex;flex-wrap:wrap;gap:var(--c3-st-global-distance-space-inline-md)}';document.head.append(style)
  }
  el.insertAdjacentHTML('afterbegin',`<p class="related-queries-demo__label">${multiple?'Multiple answers allowed':'One answer at a time'}</p>`)
  const chipHost=document.createElement('div');el.append(chipHost)
  createApp({setup(){const selected=ref([]);return ()=>h('div',{class:'related-queries-demo__content'},[h(RelatedQueries,{modelValue:selected.value,'onUpdate:modelValue':v=>{selected.value=v},multiple}),h('output',{class:'related-queries-demo__result c3-font--body--sm','aria-live':'polite'},selected.value.length?`Selected: ${selected.value.join(', ')}`:'No query selected')])}}).mount(chipHost)
}

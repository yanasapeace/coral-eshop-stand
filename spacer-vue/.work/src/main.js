import { createApp, h, reactive, computed } from 'vue'
import { c3MakeIcons } from '@coralclub/c3/dist/library/media.js'
import { C3Switch } from '@coralclub/c3/dist/components/Ui/Switch/index.js'
import { C3SegmentControl } from '@coralclub/c3/dist/components/Ui/SegmentControl/index.js'
c3MakeIcons()

// RFD product-page Spacer, source: Figma component set 1:1958 (instance 11793:117996).
// Props follow the original property definitions exactly. `isDivider` controls visibility;
// the three spacer types use their own published visual treatments.
const SIZES = [1,2,4,6,8,12,16,20,24,28,32,40,48,56,64]
const TYPE_OPTIONS = ['Cell','Section','Module']

const Spacer = {
  name:'Spacer',
  props:{
    isDivider:{type:Boolean,default:true},
    size:{type:[Number,String],default:1,validator:v=>SIZES.includes(Number(v))},
    type:{type:String,default:'Cell',validator:v=>TYPE_OPTIONS.includes(v)},
    vertical:{type:Boolean,default:false}
  },
  setup(props){
    const pixels=n=>`${Number(n)}px`
    const renderLine=()=>{
      // Cell: a centred 1px hairline in the current C3 on-subtle neutral border.
      const position=Math.round(Number(props.size)*0.5)
      return h('div',{class:['rfd-spacer','rfd-spacer--cell',props.vertical?'rfd-spacer--vertical':'rfd-spacer--horizontal']},[
        h('span',{class:'rfd-spacer__hairline','aria-hidden':'true',style:{[props.vertical?'insetInlineStart':'top']:pixels(position),...(props.vertical?{height:'100%',width:'1px'}:{height:'1px',width:'100%'})}})
      ])
    }
    const renderType=()=>{
      const dimension=pixels(props.vertical ? Number(props.size) : props.type==='Module'?8:2)
      return h('div',{class:['rfd-spacer','rfd-spacer--tone',props.vertical?'rfd-spacer--vertical':'rfd-spacer--horizontal'],'aria-hidden':'true'},[
        h('span',{class:'rfd-spacer__tint',style:{width:props.vertical?dimension:'100%',height:props.vertical?'100%':dimension}})
      ])
    }
    return ()=>{
      const label=`Spacer ${props.size}px, ${props.type}, ${props.vertical?'vertical':'horizontal'}`
      return h('div',{'class':'rfd-spacer-frame',style:{'--size':pixels(props.size)}},[
        h('div',{class:['rfd-spacer-stage',props.vertical?'rfd-spacer-stage--vertical':'rfd-spacer-stage--horizontal'],role:'img','aria-label':label},
          props.isDivider ? [props.type==='Cell' ? renderLine() : renderType()] : []
        ),
        h('div',{class:'rfd-spacer-caption','aria-hidden':'true'},[
          h('span',{class:'rfd-spacer-caption__measure'},`${props.size}px`),
          h('span',{class:'rfd-spacer-caption__type'},`${props.type} · ${props.vertical?'vertical':'horizontal'}`)
        ])
      ])
    }
  }
}

const isDark=reactive({value:false})
function applyTheme(value){document.documentElement.classList.toggle('c3-dark',value);document.documentElement.style.colorScheme=value?'dark':'light'}

// Primary demo: every Figma property is reactive and the defaults match the instance on the product.
const panel=document.getElementById('spacerProps')
const demo=document.getElementById('spacerInstance')
if(panel && demo){
  const state=reactive({isDivider:true,size:1,type:'Cell',vertical:false})
  const mapping=document.getElementById('spacerMapped')
  createApp({setup(){
    const sizes=computed(()=>SIZES.map(size=>({value:String(size),label:String(size)})))
    const types=computed(()=>TYPE_OPTIONS.map(type=>({value:type,label:type})))
    const vertical=computed(()=>[{value:'False',label:'False'},{value:'True',label:'True'}])
    const bind=(key,controls={})=>({...controls,selected:String(state[key]),list:key==='size'?sizes.value:key==='type'?types.value:vertical.value,'onUpdate:selected':v=>{state[key]=typeof state[key]==='number'?Number(v):typeof state[key]==='boolean'?v==='True':v}})
    const high=(component,props,slots,key)=>h(component,{...props,key})
    const sizeRange=()=>h(C3SegmentControl,{
      selected:String(state.size),list:sizes.value,divider:true,'aria-label':'Size',
      horizontalScrollAttrs:{style:{minWidth:0,width:'100%',maxWidth:'100%'},key:'spacer-size-range'},
      itemAttrs:{key:'spacer-size-item'},
      style:{width:'100%',maxWidth:'100%',minWidth:0},
      'onUpdate:selected':v=>{state.size=Number(v)}
    })
    return ()=>h('div',{class:'rfd-spacer-props'},[
      h('div',{class:'rfd-spacer-props__row'},[
        h(C3Switch,{label:'isDivider',block:true,itemCenter:true,modelValue:state.isDivider,'onUpdate:modelValue':v=>{state.isDivider=v}})
      ]),
      h('div',{class:'rfd-spacer-props__row'},[
        h('span',{class:'rfd-spacer-props__label'},'Size'),
        sizeRange()
      ]),
      h('div',{class:'rfd-spacer-props__row'},[
        h('span',{class:'rfd-spacer-props__label'},'Type'),
        h(C3SegmentControl,{...bind('type'),'aria-label':'Type'})
      ]),
      h('div',{class:'rfd-spacer-props__row'},[
        h('span',{class:'rfd-spacer-props__label'},'Vertical'),
        h(C3SegmentControl,{...bind('vertical'),'aria-label':'Vertical'})
      ])
    ])
  }}).mount(panel)
  createApp({setup(){return()=>h(Spacer,{...state})}}).mount(demo)
  if(mapping)createApp({setup(){return()=>h('code',JSON.stringify(state))}}).mount(mapping)
}

// The complete matrix. Each card mounts the same reusable component with its variant props.
const matrix=document.getElementById('spacerMatrix')
const matrixSizes=[44,44,44,44,44,44,65,65,65,65,65,65,65,65,65]
if(matrix){
  for(const type of TYPE_OPTIONS){
    for(const vertical of [false,true]){
      const section=document.createElement('section');section.className='rfd-spacer-matrix__group';
      const options=(type!=='Cell'&&vertical)?[2,8]:type==='Cell'?SIZES:[2,8]
      section.innerHTML=`<h3 class="rfd-spacer-matrix__title c3-font--heading--xs">${type} · ${vertical?'Vertical=True':'Vertical=False'}</h3><p class="rfd-spacer-matrix__note">${type==='Cell'?'14 sizes · 1 px neutral hairline':type==='Section'?'Size 2 · neutral divider tint':'Size 8 · module divider tint'}</p><div class="rfd-spacer-matrix__cards"></div>`
      matrix.append(section)
      const list=section.querySelector('.rfd-spacer-matrix__cards')
      for(const size of options){
        const cell=document.createElement('div');cell.className='rfd-spacer-matrix__card';list.append(cell)
        createApp({render:()=>h(Spacer,{isDivider:true,size,type,vertical})}).mount(cell)
      }
    }
  }
}

document.documentElement.dataset.spacerBoot='module-executed'

const toggle=document.getElementById('spacerTheme')
if(toggle)createApp({setup(){return()=>h(C3Switch,{label:'Dark surface',modelValue:isDark.value,'onUpdate:modelValue':v=>{isDark.value=v;applyTheme(v)}})}}).mount(toggle)

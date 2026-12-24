import { createApp, h, ref } from 'vue'
import '@coralclub/c3/style.css'
import { c3MakeIcons } from '@coralclub/c3/media'
import SwitchLanguage from '../src/SwitchLanguage.vue'
import brand from './assets/coralclub.svg?raw'
import './assets/stand.css'

// Each stand view has its own root: the existing `#app` belongs to the demo app.
// The host owns open and modelValue. No other Vue app is mounted in this document.
const DIAGNOSTICS = new URLSearchParams(location.search).has('diagnostics')
c3MakeIcons()
const cats = {
  en: { title:'Region & Language', close:'Close', start:'Open Region & Language', hint:'Click a country or a language. Closing does not reset your choice.', mobile:'Mobile', desktop:'Desktop', responsive:'Responsive', chosen:'Country', mode:'Device', brand:'coralclub', reset:'Reset selection' },
  de: { title:'Region & Sprache', close:'Schließen', start:'Region & Sprache öffnen', hint:'Land oder Sprache anklicken. Beim Schließen bleibt Ihre Auswahl erhalten.', mobile:'Mobil', desktop:'Desktop', responsive:'Responsiv', chosen:'Land', mode:'Geräteansicht', brand:'coralclub', reset:'Auswahl zurücksetzen' },
}
const State = {
  open: ref(true),
  value: ref({ country:'gb', language:'en' }),
  region: ref('europe'),
  presentation: ref('auto'),
  opened: 0,
  changes: 0,
}
function DeviceControls() {
  const p = State.presentation
  return h('div', { class:'stand-device' }, [
    h('span', { 'aria-hidden':'true', class:'stand-device__title' }, cats[State.value.value.language].mode),
    h('div', { class:'stand-device__options', role:'group', 'aria-label':cats[State.value.value.language].mode }, [
      ...['desktop','mobile','auto'].map(k => h('button', { type:'button', key:k, 'aria-pressed':p.value===k, onClick: () => { p.value=k } }, cats[State.value.value.language][k])),
    ]),
  ])
}
function Header() {
  const t = r => cats[State.value.value.language][r]
  return h('header', { class:'stand-head' }, [
    h('span', { class:'stand-brand' }, t('brand')),
    h('nav', { class:'stand-topnav', 'aria-label':'Component stand' }, [
      h('a', { href:'../index.html#region-language', target:'_top' }, '← E-shop 2.0'),
    ]),
  ])
}
function Practice() {
  const t = () => cats[State.value.value.language]
  const reset = () => { State.value.value = { country:'gb', language:'en' }; State.region.value = 'europe' }
  return h('section', { class:'stand-practice', 'aria-label':t().chosen }, [
    h('p', { class:'stand-practice__choice' }, [
      t().chosen+' ', h('strong', { 'data-region-note':'choice' }, State.value.value.country+' / '+State.value.value.language),
    ]),
    h('p', { class:'stand-practice__hint' }, t().hint),
    h('button', { type:'button', class:'stand-practice__reset', onClick:reset }, t().reset),
    h('output', { class:'sr-only', 'data-region-note':'focus', 'aria-live':'polite' }, State.value.value.country+' / '+State.value.value.language),
    ...(DIAGNOSTICS ? [h('output', {'data-region-note':'events'}, State.changes)] : []),
  ])
}
const regions = [
  { id:'europe', label:'Europe', countries:[
    { code:'de', label:'Deutschland', translations:[{value:'de',short:'Deu',label:'Deutsch'},{value:'en',short:'Eng',label:'English'}] },
    { code:'gb', label:'Britain', translations:[{value:'en',short:'Eng',label:'English'},{value:'de',short:'Deu',label:'Deutsch'}] },
  ] },
  { id:'americas', label:'America', countries:[
    { code:'br', label:'Brasil', translations:[{value:'pt',short:'Por',label:'Português'},{value:'en',short:'Eng',label:'English'}] },
  ] },
]
const setValue = next => { State.value.value=next; State.region.value=next.region }
const app = createApp({
  render: () => {
    const language = State.value.value.language
    return h('main', { class:'stand-region' }, [
      h(Header),
      h('div', { class:'stand-region__layout' }, [
        h('section', { class:'stand-region__canvas', 'aria-label':cats[language].title }, [
          h('div', { class:'stand-region__toolbar', hidden:State.presentation.value==='auto' }, [h(DeviceControls)]),
          h(SwitchLanguage, {
            open:State.open.value,
            'onUpdate:open': next => { State.open.value=next },
            modelValue:State.value.value,
            'onUpdate:modelValue': setValue,
            onChange: next => { State.changes++; setValue(next) },
            regions,
            initialRegion:State.region.value,
            title:cats[language].title,
            closeLabel:cats[language].close,
            lang:language,
            brand,
            presentation:State.presentation.value,
            formatLanguage:option => option.label,
          }),
          ...(!State.open.value ? [h('button', { type:'button', class:'stand-open', onClick:() => { State.open.value=true } }, cats[language].start)] : []),
        ]),
        h(Practice),
      ]),
    ])
  },
})
const element=document.querySelector('#region-language-app')
c3MakeIcons() // Package C3 0.100.5 async queue is replaced in the build entry only by a runtime adaption.
app.mount(element)

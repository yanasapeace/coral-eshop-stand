import { createApp, h, ref } from 'vue'
import '@coralclub/c3/style.css'
import { c3MakeIcons } from '@coralclub/c3/media'
import SwitchLanguage from '../src/SwitchLanguage.vue'
import { DEMO_REGIONS, resolveOption } from './regions.js'
import regionCopy from './region-copy.js'
import brand from './assets/coralclub.svg?raw'
import './assets/stand.css'

// Each stand view has its own root: the existing `#app` belongs to the demo app.
// The host owns open and modelValue. No other Vue app is mounted in this document.
const DIAGNOSTICS = new URLSearchParams(location.search).has('diagnostics')
c3MakeIcons()
const supportedLocales = regionCopy.locales
const supported = locale => supportedLocales.includes(locale?.toLowerCase())
const activeLocale = () => supported(State.value.value.language) ? State.value.value.language.toLowerCase() : regionCopy.defaultLocale
const format = (phrase, values) => phrase.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '')
const copy = locale => regionCopy.strings[supported(locale) ? locale : regionCopy.defaultLocale]
const countryKey = (country, region) => country.code === 'global-delivery' ? 'country/global-delivery'
  : region.id === 'global-delivery' ? `global_delivery/${country.code.toUpperCase()}_GLOBAL` : `country/${country.code}`
const countryLabel = (country, region, locale) => regionCopy.countries[countryKey(country, region)]?.[copy(locale).languageTags[locale]]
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
  const t = () => copy(activeLocale())
  return h('div', { class:'stand-device' }, [
    h('span', { 'aria-hidden':'true', class:'stand-device__title' }, t().mode),
    h('div', { class:'stand-device__options', role:'group', 'aria-label':t().mode }, [
      ...['desktop','mobile','auto'].map(k => h('button', { type:'button', key:k, 'aria-pressed':p.value===k, onClick: () => { p.value=k } }, t()[k])),
    ]),
  ])
}
function Header() {
  const t = copy(activeLocale())
  return h('header', { class:'stand-head' }, [
    h('span', { class:'stand-brand' }, t.brand),
    h('nav', { class:'stand-topnav', 'aria-label':'Component stand' }, [
      h('a', { href:'../index.html#region-language', target:'_top' }, '← E-shop 2.0'),
    ]),
  ])
}
function Practice() {
  const locale = activeLocale()
  const t = () => copy(locale)
  const localName = () => resolveOption({regions: regionsFor(locale), ...State.value.value})
  const reset = () => { State.value.value = { country:'gb', region:'europe', language:'en' }; State.region.value = 'europe' }
  return h('section', { class:'stand-practice', 'aria-label':t().chosen }, [
    h('p', { class:'stand-practice__choice' }, [
      t().chosen+': ', h('strong', { 'data-region-note':'choice' }, format(t().sample, {country: localName().label ?? State.value.value.country, language: t().languages[locale]})),
      ' ', h('small', {'data-region-note':'selection-code'}, State.value.value.country+' / '+State.value.value.language),
    ]),
    h('p', { class:'stand-practice__hint' }, t().hint),
    h('p', { class:'stand-practice__hint' }, t().hintTable),
    h('button', { type:'button', class:'stand-practice__reset', onClick:reset }, t().reset),
    h('output', { class:'sr-only', 'data-region-note':'focus', 'aria-live':'polite' }, format(t().sample, {country:localName().label ?? State.value.value.country,language:t().languages[locale]})),
    ...(DIAGNOSTICS ? [h('output', {'data-region-note':'events'}, State.changes)] : []),
  ])
}
function translated(regions, locale) {
  const l = supported(locale) ? locale : regionCopy.defaultLocale
  return regions.map(region => ({
    ...region, label: regionCopy.regions[l][region.id] ?? region.label,
    countries:region.countries.map(country=> {
      const translationOptions = country.translations.map(option => {
        const previewLocale = supported(option.value) ? option.value : null
        return { ...option, previewLocale, label: previewLocale ? copy(previewLocale).languages[previewLocale] : option.label,
          short: copy(l).shorts[previewLocale] ?? copy(l).shorts.en,
          href: option.href ? withLocale(option.href, option.value, regionCopy.strings[previewLocale || 'en']) : option.href }
      })
      const name = countryLabel(country, region, l) ?? country.label
      return { ...country, label:name, translations:translationOptions, translationOptions }
    }),
  }))
}
function withLocale(href, lang, t) {
  if (!t.query) return href
  try {
    const uri=new URL(href)
    uri.searchParams.set('language',t.query[lang] ?? lang)
    return uri.href
  } catch { return href }
}
const regions = window.CoralCountryPartition ? window.CoralCountryPartition(DEMO_REGIONS) : DEMO_REGIONS
const regionsFor = locale => translated(regions, locale)
const setValue = next => {
  const safe=next ?? State.value.value
  State.value.value=safe
  State.region.value=safe.region || State.region.value
}
const app = createApp({
  render: () => {
    const locale=activeLocale()
    const t=copy(locale), collection=regionsFor(locale)
    const name=resolveOption({regions:collection,...State.value.value})
    return h('main', { class:'stand-region',dir:'ltr',lang:locale }, [
      h(Header),
      h('div', { class:'stand-region__layout' }, [
        h('section', { class:'stand-region__canvas', 'aria-label':t.title }, [
          h('div', { class:'stand-region__toolbar', hidden:State.presentation.value==='auto' }, [h(DeviceControls)]),
          h(SwitchLanguage, {
            open:State.open.value,
            'onUpdate:open': next => { State.open.value=next },
            modelValue: State.value.value,
            'onUpdate:modelValue': setValue,
            onChange: next => { State.changes++; setValue(next) },
            regions:collection,
            initialRegion:State.region.value,
            title:t.title,
            closeLabel:t.close,
            lang:locale,
            brand,
            presentation:State.presentation.value,
            formatLanguage: (option, languageCode) => option.previewLocale ? t.languages[option.previewLocale] : option.label,
          }),
          ...(!State.open.value ? [h('button', { type:'button', class:'stand-open', onClick:() => { State.open.value=true } }, t.start)] : []),
        ]),
        h(Practice),
      ]),
    ])
  },
})
const element=document.querySelector('#region-language-app')
c3MakeIcons() // Package C3 0.100.5 async queue is replaced in the build entry only by a runtime adaption.
app.mount(element)

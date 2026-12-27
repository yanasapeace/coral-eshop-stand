// Footer component: the original C3 footer markup and its Region & Language
// integration from one Vue app. C3 0.100.5 style.css is only a base stylesheet,
// so its own component styles are also imported here for the real field/button.
import { createApp } from 'vue'
import '@coralclub/c3/style.css'
import '../node_modules/@coralclub/c3/dist/components/Ui/Button/styleToken.css'
import '../node_modules/@coralclub/c3/dist/components/Ui/Field/styleToken.css'
import '../node_modules/@coralclub/c3/dist/components/Ui/Input/styleToken.css'
import '../node_modules/@coralclub/c3/dist/components/Ui/Icon/styleToken.css'
import '../node_modules/@coralclub/c3/dist/components/Ui/Accordion/styleToken.css'
import '../node_modules/@coralclub/c3/dist/components/Ui/Avatar/styleToken.css'
import { c3MakeIcons } from '@coralclub/c3/media'
import RegionLanguage from './SwitchLanguage.vue'
import Footer from './footer-original.js'
import { DEMO_REGIONS } from './regions.js'
import { regionListSource } from './demo-catalog.js'
import regionCopy from './region-copy.js'
import { Fragment, h, ref } from 'vue'

const Root = {
  name: 'FooterWithRegionLanguage',
  setup() {
    /* Two builds of the same app: the footer (trigger only — it asks the page to open the
       selector) and `?modal` for the page's own modal layer. */
    const MODAL = import.meta.env.VITE_FOOTER_MODAL === true || new URLSearchParams(location.search).has('modal')
    const open = ref(MODAL)
    const requestRegion = () => {
      if (MODAL) return
      try { parent.postMessage({ type: 'footer:region-open' }, '*') } catch (e) { open.value = true }
      parent !== window && parent.postMessage ? null : (open.value = true)
    }
    const value = ref({ country: 'gb', region: 'europe', language: 'en' })
    const activeLocale = () => regionCopy.locales.includes(value.value.language) ? value.value.language : regionCopy.defaultLocale
    const regions = () => regionListSource(DEMO_REGIONS, regionCopy, activeLocale())
    /* Modal build: the selector is the page's layer on its own — no footer behind it and
       no trigger button, which on the page belongs to the footer alone. */
    if (MODAL) {
      /* No wrapper at all: the dialog is the only layer. A host div around it became the
         dialog's containing block and capped the selector at the width it was zoomed to. */
      /* Controlled from here: the selector reports the picked language through onChange and
         pick-language; both update this one state object, and the props below re-render. */
      /* A language chip reports the country and the language; the pill it was clicked in
         belongs to that country either way, so the state is taken from both fields. */
      const pick = next => {
        if (!next) return
        const country = next.country || next.code
        const language = next.language || next.value
        if (!country || !language) return
        value.value = { country, region: next.region || value.value.region, language }
      }
      /* The standalone build loses the chips' own click handler, so the overlay documents'
         small script reports the picked country/language here. */
      window.__footerRegionPick = pick
      return () => h(Fragment, null, [h(RegionLanguage, {
          open: open.value, 'onUpdate:open': next => { open.value = next },
          bare: true,
          modelValue: value.value, 'onUpdate:modelValue': next => { value.value = next },
          /* A language chip reports its choice only through these two events; without the
             handlers the state never changed and the chip looked dead on the second click. */
          onChange: pick,
          'onPick-language': pick,
          regions: regions(), initialRegion: 'europe', lang: activeLocale(),
          title: regionCopy.strings[activeLocale()].title, closeLabel: regionCopy.strings[activeLocale()].close,
          formatLanguage: (option, code) => option.previewLocale ? regionCopy.strings[code].languages[option.previewLocale] : option.label,
        })])
    }
    return () => h('div', { class: 'footer-region-root', style: open.value ? undefined : { height: '0' } }, [
      h(Footer, { onRegion: requestRegion }),
      h('div', { class: 'region-footer-layer', 'data-region-footer': '', style: { display: open.value ? 'flex' : 'none' } }, [h(RegionLanguage, {
        open: open.value, 'onUpdate:open': next => { open.value = next },
        modelValue: value.value, 'onUpdate:modelValue': next => { value.value = next },
        regions: regions(), initialRegion: 'europe', lang: activeLocale(),
        title: regionCopy.strings[activeLocale()].title, closeLabel: regionCopy.strings[activeLocale()].close,
        formatLanguage: (option, code) => option.previewLocale ? regionCopy.strings[code].languages[option.previewLocale] : option.label,
      })]),
    ])
  },
}
const app = createApp(Root)
app.mount('#app')
export { Root }

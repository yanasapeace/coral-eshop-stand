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
import { h, ref } from 'vue'

const Root = {
  name: 'FooterWithRegionLanguage',
  setup() {
    const open = ref(false)
    const value = ref({ country: 'gb', region: 'europe', language: 'en' })
    const activeLocale = () => regionCopy.locales.includes(value.value.language) ? value.value.language : regionCopy.defaultLocale
    const regions = () => regionListSource(DEMO_REGIONS, regionCopy, activeLocale())
    return () => h('div', { class: 'footer-region-root', style: open.value ? undefined : { height: '0' } }, [
      h(Footer, { onRegion: () => { open.value = true } }),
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

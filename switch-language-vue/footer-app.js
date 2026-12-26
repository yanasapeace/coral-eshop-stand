// Directly reusable FooterRegion: public Vue Footer renderer + real SFC dialog.
// c3MakeIcons() and C3 package styles must be installed by the host application.
// The dialog mounts only while open and is hosted in a fixed viewport layer.
import { defineComponent, h, ref } from 'vue'
import Footer from './footer-original.js'
import RegionLanguage from './SwitchLanguage.vue'
import { DEMO_REGIONS } from './regions.js'
import { regionListSource } from './demo-catalog.js'
import regionCopy from './region-copy.js'

export const FooterWithRegion = defineComponent({
  name: 'FooterWithRegionLanguage',
  setup() {
    const open = ref(false)
    const selected = ref({ country: 'gb', region: 'europe', language: 'en' })
    const locale = () => regionCopy.locales.includes(selected.value.language) ? selected.value.language : regionCopy.defaultLocale
    return () => h('div', { class: 'footer-region-root' }, [
      h(Footer, { onRegion: () => { open.value = true } }),
      open.value ? h('div', { class: 'region-footer-layer', 'data-region-footer': '' }, [h(RegionLanguage, {
        open: open.value, 'onUpdate:open': next => { open.value = next },
        modelValue: selected.value, 'onUpdate:modelValue': next => { selected.value = next },
        regions: regionListSource(DEMO_REGIONS, regionCopy, locale()), initialRegion: 'europe', lang: locale(),
        title: regionCopy.strings[locale()].title, closeLabel: regionCopy.strings[locale()].close,
        formatLanguage: (option, code) => option.previewLocale ? regionCopy.strings[code].languages[option.previewLocale] : option.label,
      })]) : null,
    ])
  },
})
export { Footer, RegionLanguage }
export default FooterWithRegion

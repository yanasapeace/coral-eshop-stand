# Footer + Region & Language

`Footer.vue` (entry module) exports the reusable `createRegionFooter` factory: the
published **C3 Footer renderer**, unchanged except its country control, and the
**Region & Language** SFC in the same component scope.

- The single **Region & language** button sits in the footer contact bar.
- Its Vue `onRegion` prop opens the already styled language selector.
- The selector is hosted in a viewport-fixed layer above both host and footer.
- The selection stays local to this integrated component; integrate your own
  country/translation source by passing `regions` and handling `onChange`.
- `npm run build:footer` produces `../footer-region.html` for the stand/Shop pages.
- `assets/footer-region.css` and `assets/footer-region.js` are shared by the
  static pages. They only promote the existing footer iframe above the page
  while the dialog is open; no page holds footer or dialog markup.

For direct Vue mounting, import the factory and mount it in your application's
root, with the SFC's CSS and @coralclub/c3 styles loaded:

```js
import { createRegionFooter } from './path/to/coral-eshop-stand/switch-language-vue/Footer.vue'
// npm package dependency in the real host:
import '@coralclub/c3/style.css'
import { c3MakeIcons } from '@coralclub/c3/media'
import './footer-region.css'
c3MakeIcons()
createRegionFooter({ regions, onChange: ({ country, language }) => applyLocale(country, language) }).mount('#app')
```

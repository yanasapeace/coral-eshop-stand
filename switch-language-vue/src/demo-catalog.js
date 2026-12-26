// Component-level country catalogue and copy. Never hard-code page coordinates.
export function regionListSource(regions, copy, locale) {
  const l = copy.locales.includes(locale) ? locale : copy.defaultLocale
  const text = copy.strings[l]
  const nameFor = (country, region) => copy.countries[country.code === 'global-delivery' ? 'country/global-delivery'
    : region.id === 'global-delivery' ? `global_delivery/${country.code.toUpperCase()}_GLOBAL` : `country/${country.code}`]?.[text.languageTags[l]]
  return regions.map(region => ({ ...region, label: text.regions[region.id] ?? region.label,
    countries: region.countries.map(country => {
      const translations = country.translations.map(option => {
        const preview = copy.locales.includes(option.value) ? option.value : null
        return { ...option, previewLocale: preview, href: option.href ? withLocale(option.href, option.value, copy.strings[preview || 'en']) : option.href,
          label: preview ? copy.strings[preview].languages[preview] : option.label,
          short: text.shorts[preview] ?? text.shorts.en }
      })
      return { ...country, label: nameFor(country, region) ?? country.label, translations, translationOptions: translations }
    }) }))
}
function withLocale(href, locale, copy) {
  if (!copy.query) return href
  try { const url = new URL(href); url.searchParams.set('language', copy.query[locale] ?? locale); return url.href } catch { return href }
}

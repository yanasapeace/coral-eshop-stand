// Демо-каталог для витрины. В приложении передайте свои страны, языки и направления.
// translations — подписи опций текущего интерфейса, а не переводимый текст: обе
// локали остаются видимыми в строке выбранной страны.
export const DEMO_REGIONS = [
  {
    id: 'africa', label: 'Africa, Middle East, and India',
    countries: [
      { code: 'za', label: 'South Africa' },
      { code: 'ae', label: 'United Arab Emirates', finish: '🇦🇪' },
      { code: 'in', label: 'India', finish: '🇮🇳' }
    ]
  },
  {
    id: 'asia', label: 'Asia Pacific',
    countries: [
      { code: 'au', label: 'Australia' },
      { code: 'jp', label: 'Japan' },
      { code: 'kr', label: 'South Korea' }
    ]
  },
  {
    id: 'europe', label: 'Europe',
    countries: [
      { code: 'at', label: 'Austria', translations: [{ value: 'de', short: 'Deu', label: 'Deutsch' }] },
      { code: 'al', label: 'Albania', translations: [{ value: 'sq', short: 'Alb', label: 'Shqip' }] },
      { code: 'ad', label: 'Andorra', translations: [{ value: 'ca', short: 'Cat', label: 'Català' }] },
      { code: 'am', label: 'Armenia', translations: [{ value: 'hy', short: 'Arm', label: 'Հայերեն' }] },
      { code: 'by', label: 'Belarus', translations: [{ value: 'be', short: 'Bel', label: 'Беларуская' }] },
      { code: 'be', label: 'Belgium', translations: [{ value: 'nl', short: 'Nld', label: 'Nederlands' }, { value: 'fr', short: 'Fra', label: 'Français' }] },
      { code: 'gb', label: 'Britain', translations: [{ value: 'en', short: 'Eng', label: 'English' }, { value: 'de', short: 'Deu', label: 'Deutsch' }], featured: true },
      { code: 'fr', label: 'France', translations: [{ value: 'fr', short: 'Fra', label: 'Français' }] },
      { code: 'it', label: 'Italy', translations: [{ value: 'it', short: 'Ita', label: 'Italiano' }] },
      { code: 'de', label: 'Deutschland', translations: [{ value: 'de', short: 'Deu', label: 'Deutsch' }, { value: 'en', short: 'Eng', label: 'English' }], featured: true },
      { code: 'dk', label: 'Denmark', translations: [{ value: 'da', short: 'Dan', label: 'Dansk' }] },
      { code: 'ru', label: 'Russia', translations: [{ value: 'ru', short: 'Rus', label: 'Русский' }] },
      { code: 'ch', label: 'Switzerland', translations: [{ value: 'de', short: 'Deu', label: 'Deutsch' }] }
    ]
  },
  {
    id: 'america', label: 'America',
    countries: [
      { code: 'br', label: 'Brasil', translations: [{ value: 'pt', short: 'Por', label: 'Português' }] },
      { code: 'ca', label: 'Canada', translations: [{ value: 'en', short: 'Eng', label: 'English' }, { value: 'fr', short: 'Fra', label: 'Français' }] },
      { code: 'mx', label: 'Mexico', translations: [{ value: 'es', short: 'Esp', label: 'Español' }] },
      { code: 'us', label: 'United States', translations: [{ value: 'en', short: 'Eng', label: 'English' }, { value: 'es', short: 'Esp', label: 'Español' }] }
    ]
  }
]

/** Направление языка — стандартные коды CLDR, их же можно передать во Vue в lang. */
export const TEXT_DIRECTIONS = { ar: 'rtl', he: 'rtl', fa: 'rtl', ur: 'rtl' }

export const DEFAULT_LOCALE = { country: 'gb', language: 'en' }

export function resolveOption({ regions, country, language }) {
  for (const region of regions) {
    const option = region.countries.find(item => item.code === country)
    if (option) return { region: region.id, country, language, ...option }
  }
  return { language }
}

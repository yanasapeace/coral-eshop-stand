<script setup>
/**
 * Region & Language. Figma Rich components, 7209:156877.
 * Desktop: 7209:156878. Mobile: 7209:156918 (включая shared region tabs).
 *
 * Окно ответственности за открытие остаётся у родителя: open / update:open.
 * Выбор применяется сразу после клика по стране, по языку или по вкладке.
 */
import { computed, ref, watch, watchPostEffect, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { DEFAULT_LOCALE, DEMO_REGIONS, TEXT_DIRECTIONS, resolveOption } from './regions.js'
import RegionLanguageOptions from './RegionLanguageOptions.vue'

const props = defineProps({
  /** Открыто ли окно. Управляется родителем через v-model:open. */
  open: { type: Boolean, default: false },
  /** Направления [{ id, label, countries: [{ code, label, translations: [{ value, short, label }] }] }]. */
  regions: { type: Array, default: () => DEMO_REGIONS },
  modelValue: { type: Object, default: () => DEFAULT_LOCALE },
  /** Только выбранное направление на старте, не глобальный default у всех окон. */
  initialRegion: { type: String, default: 'europe' },
  /** 'auto' перестраивает окно на 768px; desktop/mobile — для встроенного превью. */
  presentation: { type: String, default: 'auto' },
  title: { type: String, required: true },
  closeLabel: { type: String, required: true },
  /** Функция подписи одной опции для Вашей локали: (it, language) => string. */
  formatLanguage: { type: Function, default: (it, language) => it.label },
  /** Логотип шапки. В макете это марка Coral Club, а не заголовок окна. */
  brand: { type: String, default: '' },
  lang: { type: String, default: 'en' },
  bare: { type: Boolean, default: false },
})

const emit = defineEmits(['update:open', 'update:modelValue', 'change', 'pick-language'])

const dialog = ref(null)
let tabsListElement, optionsList = null
const region = ref(props.initialRegion)
const current = computed(() =>
  resolveOption({ regions: props.regions, ...props.modelValue }))
const activeRegion = computed(() =>
  props.regions.some(item => item.id === region.value) ? region.value : props.regions[0]?.id)
const countries = computed(() =>
  props.regions.find(item => item.id === activeRegion.value)?.countries ?? [])
// Как в макете: идём по колонкам сверху вниз. Короткие списки не оставляют пустые колонки.
const columns = computed(() => {
  const list = countries.value
  const base = Math.floor(list.length / 3), remainder = list.length % 3
  let start = 0
  return [0, 1, 2].map(index => list.slice(start, start += base + (index < remainder ? 1 : 0)))
})
const direction = computed(() => TEXT_DIRECTIONS[current.value.language] ?? 'ltr')

const isMobile = ref(false)
let viewport = null
const onViewportChange = event => { isMobile.value = event.matches }
onMounted(() => {
  if (props.presentation !== 'auto') return
  viewport = window.matchMedia('(max-width: 767px)')
  onViewportChange(viewport)
  viewport.addEventListener('change', onViewportChange)
})
onBeforeUnmount(() => viewport?.removeEventListener('change', onViewportChange))
const phone = computed(() => props.presentation === 'mobile' || (props.presentation === 'auto' && isMobile.value))

function isDomEvent(x) {
  return typeof x === 'object' && x !== null && typeof x.target?.closest === 'function'
}
function isElementInEvent(nativeEvent, selector) {
  return isDomEvent(nativeEvent) && nativeEvent.composedPath().some(el => el.matches?.(selector))
}
const hovered = ref('')
const focused = ref(false)
function optionsFocusIn(event) { focused.value = Boolean(event.target.closest?.('.c3-chip')) }
function optionsFocusOut() { focused.value = false }
function optionsMounted(list) { optionsList = list?.$el ?? list }
onBeforeUnmount(() => { focused.value = false; cancelIntent() })
function cancelIntent() {
  focused.value = false
}
function openHover(option) {
  if (typeof option === 'string') option = countries.value.find(country => country.code === option)
  const next = option?.code
  if (!next || !countries.value.some(country => country.code === next)) return
  hovered.value = next
}
function closeHover(code) {
  if (hovered.value !== code) return
  hovered.value = ''
}
function leaveOptions(event) {
  if (event.currentTarget.contains(event.relatedTarget)) return
  const row = event.currentTarget.closest('.lang-window__countries [data-value]')
  if (row?.matches(':hover') || event.currentTarget.matches(':hover')) return
  closeHover(row?.dataset.value ?? hovered.value)
}
function syncLocale(next) {
  if (typeof next !== 'string') return
  const country = hovered.value || props.modelValue.country
  const list = countries.value.find(item => item.code === country && item.translations.some(option => option.value === next))
  if (!list?.translations.some(option => option.value === next)) return
  if (country === props.modelValue.country && next === props.modelValue.language) return
  const value = { country, region: activeRegion.value, language: next, direction: TEXT_DIRECTIONS[next] ?? 'ltr' }
  // Язык закрепляет страну. Визуально она остаётся current, пока не выбрана
  // другая страна, даже когда указатель уже ушёл со строки.
  hovered.value = country
  focused.value = false
  emit('update:modelValue', value)
  if (next !== current.value.language) emit('change', value)
}
function pickLanguage(next, code) {
  if (!code || !countries.value.some(item => item.code === code)) return
  const source = countries.value.find(item => item.code === code && item.translations.length)
  const choice = source?.translationOptions?.find(option => option.value === next)
    ?? source?.translations?.find(option => option.value === next)
  if (!choice) return
  const value = { country: code, region: activeRegion.value, language: choice.value, direction: TEXT_DIRECTIONS[choice.value] ?? 'ltr' }
  hovered.value = code
  focused.value = false
  // Смена языка интерфейса: не даём hover выделенной страны снова подставить
  // язык по умолчанию (первый чипс) при следующем шевелении указателя.
  if (choice.value !== props.modelValue.language) {
    emit('pick-language', value)
    emit('update:modelValue', value)
    emit('change', value)
  }
}
function selectCountry(option) {
  const country = typeof option === 'string' ? option : option?.code
  if (!country || !countries.value.some(item => item.code === country)) return
  const value = props.modelValue
  if (country === value.country) {
    // Повторный выбор страны закрепляет её как current, не меняя язык.
    hovered.value = country
    return
  }
  const source = countries.value.find(item => item.code === country && item.translations.length)
  const next = { country, region: activeRegion.value, language: source.translations?.[0]?.value ?? value.language }
  next.direction = TEXT_DIRECTIONS[next.language] ?? 'ltr'
  hovered.value = country
  region.value = next.region
  focused.value = false
  emit('update:modelValue', next)
  emit('change', next)
}
function showsOptions(country) {
  return phone.value || country.code === props.modelValue.country || hovered.value === country.code
}
// Пустая часть строки справа тоже наводит на её страну и показывает языки.
// Если она уходит под сам чип, текущий язык не переключаем: чип остаётся
// кликабельным, а hover выбранной страны стабилен.
function keepCountryPointer(event) {
  const row = event.target.closest?.('[data-value]')
  const country = countries.value.find(item => item.code === row?.dataset.value)
  if (!country || phone.value) return
  const bounds = row.getBoundingClientRect()
  const languages = row.querySelector('.region-options')?.getBoundingClientRect()
  if (languages && event.clientX >= languages.left) return
  hovered.value = country.code
}

// В C3 0.100.5 обработчик нативного клика TabItem не пробрасывает data-value.
// Используем data-value и добавляем клавиатурную навигацию по ARIA tabs.
function selectRegion(event, value) {
  const target = isDomEvent(event) ? event.target : typeof event === 'string' ? null : event?.originalEvent?.target
  const tab = typeof target?.closest === 'function' ? target.closest('[role="tab"][data-value]') : null
  const id = tab?.dataset.value ?? (typeof event === 'string' ? event : typeof value === 'string' ? value : undefined)
  if (id && props.regions.some(r => r.id === id)) region.value = id
}
function onTabsKeydown(event) {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
  event.preventDefault()
  const controls = [...event.currentTarget.querySelectorAll('[role="tab"]')]
  const currentIndex = Math.max(0, controls.indexOf(event.target.closest('[role="tab"]')))
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? controls.length - 1
    : (currentIndex + (event.key === 'ArrowRight' ? 1 : -1) + controls.length) % controls.length
  const nextTab = controls[next]
  if (!nextTab) return
  region.value = nextTab.dataset.value
  nextTick(() => nextTab.focus())
}
function bindTabs(el = tabsListElement ?? dialog.value?.querySelector('.lang-window__tabs')) {
  for (const node of el?.querySelectorAll?.('[role="tab"][data-value]') ?? []) {
    if (node.dataset.langClickBound) continue
    node.dataset.langClickBound = 'true'
    node.addEventListener('click', selectRegion)
  }
}
let clickObserver
onMounted(() => {
  // C3 0.100.5 шлёт @click нативным Event: регион читается напрямую с tab.
  tabsListElement = dialog.value.querySelector('.lang-window__tabs')
  tabsListElement?.querySelector('.c3-horizontalScroll')?.setAttribute('aria-label', props.title)
  bindTabs(tabsListElement)
  clickObserver = new MutationObserver(() => bindTabs(tabsListElement))
  clickObserver.observe(dialog.value, { childList: true, subtree: true })
})
onBeforeUnmount(() => clickObserver?.disconnect())
const tabs = computed(() => props.regions.map(r => ({ label: r.label, value: r.id })))

watch(() => activeRegion.value, () => {
  cancelIntent()
  hovered.value = ''
  if (props.open) tabScrollPending.value = true
})
watch([phone, () => props.open, () => props.modelValue.country], () => {
  cancelIntent()
  hovered.value = ''
  focused.value = false
})
const tabScrollPending = ref(false)
watch([() => props.open, phone, () => props.regions], async () => {
  await nextTick()
  tabsListElement = dialog.value?.querySelector('.lang-window__tabs')
  if (tabsListElement?.isConnected) {
    tabsListElement.querySelector('.c3-horizontalScroll')?.setAttribute('aria-label', props.title)
    clickObserver?.disconnect()
    clickObserver?.observe(dialog.value, { childList: true, subtree: true })
  }
  bindTabs()
}, { flush: 'post' })
watchPostEffect(() => {
  const current = activeRegion.value
  if (props.open) {
    const el = dialog.value
    el?.querySelector(':scope > .lang-window__body')?.setAttribute('data-region', current)
    const list = tabsListElement?.isConnected ? tabsListElement : dialog.value?.querySelector('.lang-window__tabs')
    bindTabs(list)
  }
  if (tabScrollPending.value) {
    dialog.value?.querySelector('.lang-window__tabs .c3-horizontalScroll')?.scrollTo({ left: 0 })
    tabScrollPending.value = false
  }
})
</script>

<template>
  <dialog
    v-show="open"
    ref="dialog"
    class="lang-window lang-dialog" :class="{ 'lang-window--mobile': phone, 'lang-window--bare': bare }"
    :open="open" :hidden="!open" role="dialog" aria-modal="false" :aria-label="title"
    :inert="!open"
  >
    <div class="lang-window__body">
      <header v-if="phone" class="lang-window__mobile-header">
        <span class="c3-font--body--lg">{{ title }}</span>
        <C3Button ghost size="sm" icon-only icon="x-md" rounded-full :aria-label="closeLabel" @click="emit('update:open', false)"><template #label /></C3Button>
      </header>
      <template v-else>
        <header class="lang-window__desktop-header">
          <C3Button ghost size="lg" icon-only icon="x-md" rounded-full :aria-label="closeLabel" @click="emit('update:open', false)"><template #label /></C3Button>
        </header>
        <h2 class="lang-window__title c3-font--heading--md">{{ title }}</h2>
      </template>
      <C3TabsNavigation
        @keydown="onTabsKeydown"
        class="lang-window__tabs"
        :list="tabs"
        :selected="activeRegion"
        divider
      />
      <ul :dir="direction" :lang="lang" :role="phone ? 'list' : undefined" :class="phone ? 'lang-window__countries lang-window__countries--mobile' : 'lang-window__countries lang-window__countries--grid'">
          <li v-for="country in countries" :key="country.code"
            :class="['c3-listItem', { 'c3-listItem--selected': country.code === modelValue.country }]"
            tabindex="0" role="option" :aria-selected="String(country.code === modelValue.country)" :aria-label="country.label"
            :aria-current="country.code === modelValue.country ? 'true' : undefined"
            :data-value="country.code" :data-region-hover="!phone && hovered === country.code ? '' : undefined"
            :data-state="country.code === modelValue.country ? 'current' : !phone && hovered === country.code ? 'hover' : 'default'"
            @click="selectCountry(country)" @pointermove="keepCountryPointer" @keydown.enter.self.prevent="selectCountry(country)"
            @keydown.space.self.prevent="selectCountry(country)" @pointerenter="openHover(country)"
            @pointerleave="closeHover(country.code)">
            <span class="lang-window__marker" aria-hidden="true" />
            <span class="c3-listItem__label">{{ country.label }}</span>
            <RegionLanguageOptions v-if="showsOptions(country)" :regions="regions" :country="country.code" :value="country.code"
              :language="country.code === modelValue.country ? modelValue.language : country.translations?.[0]?.value ?? lang"
              :current="country.code === modelValue.country" :hovered="!phone && hovered === country.code" :inline="phone"
              :format="(option, languageCode) => `${formatLanguage(option, languageCode)}, ${country.label}`"
              @mouseleave="leaveOptions" @focusin="optionsFocusIn" @focusout="optionsFocusOut"
              @pick="language => pickLanguage(language, country.code)" />
          </li>
      </ul>
    </div>
  </dialog>
</template>

<style scoped lang="scss">
@use '@coralclub/c3/ui-properties' as ui;

.lang-window {
  container: region-language / inline-size;
  color: rgb(var(--c3-st-content-foreground-color-neutral-primary));
  border-radius: var(--c3-st-selectable-borderRadius-size-md);
  overflow: hidden;
  box-sizing: border-box;
  max-inline-size: 100%;
  inline-size: min(100%, 1440px);
  block-size: auto;
}

.lang-window__body {
  display: flex;
  flex-direction: column;
  gap: var(--c3-st-global-distance-space-stack-3xl);
  inline-size: 100%;
  min-inline-size: 0;
  block-size: auto;
  padding: var(--c3-st-global-distance-space-inset-xl) var(--c3-st-global-distance-space-inset-8xl)
    var(--c3-st-global-distance-space-inset-9xl) var(--c3-st-global-distance-space-inset-5xl);
}

/* Закрытие — крайний справа элемент шапки, заголовок — слева. */
.lang-window__desktop-header {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: var(--c3-st-global-distance-space-inline-2xl);
  block-size: var(--c3-ot-dimension-350);
  margin-block-end: var(--c3-st-global-distance-space-stack-3xl);
  flex: none;
}

.lang-window__desktop-header :deep(.c3-button) {
  margin-right: calc(var(--c3-st-global-distance-space-inset-2xl) * -1);
}

.lang-window__title {
  position: absolute;
  inset-block-start: var(--c3-st-global-distance-space-inset-xl);
  /* 24 px от края диалога: та же вертикаль, что у имён стран (16 + 8). */
  inset-inline-start: calc(
    var(--c3-ot-dimension-150) + var(--c3-ot-dimension-50)
  );
  margin: 0;
  text-align: start;
  pointer-events: none;
}

.lang-window__body {
  position: relative;
}

.lang-window__tabs {
  --c3-tabItem-indicator-height: var(--c3-st-global-distance-space-inline-xs);
  --c3-tabItem-indicator-top: auto;
  --c3-tabItem-paddingX: var(--c3-st-global-distance-space-inset-xl);
  --c3-tabItem-paddingY: var(--c3-st-global-distance-space-inset-lg);
  min-inline-size: 0;
}

/* Между вкладками 20 px; половину зазора даёт каждая соседняя вкладка
   через собственные внешние поля, поэтому у первой слева отступа нет. */
.lang-window__tabs :deep([role='tab']) {
  margin-inline: var(--c3-ot-dimension-62);
}
.lang-window__tabs :deep([role='tab']:first-child) {
  margin-inline-start: 0;
}
.lang-window__tabs :deep([role='tab']:last-child) {
  margin-inline-end: 0;
}
.lang-window__tabs :deep(.c3-tabsNavigation__list),
.lang-window__tabs :deep(.c3-horizontalScroll) {
  gap: 0;
  justify-content: flex-start;
  scroll-padding-inline-start: var(--c3-st-global-distance-space-inset-2xl);
}

.lang-window__tabs :deep(.c3-tabItem) {
  flex-grow: 0;
  background-color: transparent !important;
  background-image: none !important;
  align-self: stretch !important;
  padding: var(--c3-st-global-distance-space-inset-lg) var(--c3-st-global-distance-space-inset-xl);
  color: rgb(var(--c3-st-content-foreground-color-neutral-secondary));
  font-size: var(--c3-ot-typography-fontSize-size-scale-100);
  line-height: var(--c3-ot-typography-lineHeight-125);
  font-weight: var(--c3-ot-typography-fontWeight-400);
  transition: color var(--d-sys-transitionDuration-standard) ease;
}

.lang-window__tabs :deep(.c3-tabItem--selected) {
  color: rgb(var(--c3-st-content-foreground-color-neutral-primary));
  font-weight: var(--c3-ot-typography-fontWeight-500);
}

.lang-window__tabs :deep(.c3-tabItem--selected)::before {
  content: '';
  position: absolute;
  inset-inline: var(--c3-st-global-distance-space-inset-xl);
  inset-block-end: 0;
  block-size: var(--c3-st-global-distance-space-inline-xs);
  opacity: 1;
  background-color: rgb(var(--c3-st-content-foreground-color-primary-primary));
}

/* C3 breakpoint xl = 1280 px: до него три колонки, от него — четыре.
   Неполный последний ряд занимает левые колонки. */
.lang-window__countries {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-auto-flow: column;
  grid-template-rows: repeat(16, minmax(var(--c3-ot-dimension-300), auto));
  align-content: start;
  column-gap: var(--c3-st-global-distance-space-inline-6xl);
  align-items: start;
  min-inline-size: 0;
  margin: var(--c3-st-global-distance-space-stack-2xl) 0 0;
  padding: 0;
  list-style: none;
}
@container (min-width: 1280px) {
  /* The full-screen overlay uses the free width instead of a fixed 4 × 12 card grid. */
  .lang-window--bare & {
    .lang-window__countries--grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      grid-template-rows: repeat(12, minmax(var(--c3-ot-dimension-300), auto));
    }
    .lang-window__countries--grid > li:nth-child(12n+1) { grid-column: 1; grid-row: 1; }
    .lang-window__countries--grid > li:nth-child(12n+2) { grid-column: 1; grid-row: 2; }
    .lang-window__countries--grid > li:nth-child(12n+3) { grid-column: 1; grid-row: 3; }
    .lang-window__countries--grid > li:nth-child(12n+4) { grid-column: 1; grid-row: 4; }
    .lang-window__countries--grid > li:nth-child(12n+5) { grid-column: 1; grid-row: 5; }
    .lang-window__countries--grid > li:nth-child(12n+6) { grid-column: 1; grid-row: 6; }
    .lang-window__countries--grid > li:nth-child(12n+7) { grid-column: 1; grid-row: 7; }
    .lang-window__countries--grid > li:nth-child(12n+8) { grid-column: 1; grid-row: 8; }
    .lang-window__countries--grid > li:nth-child(12n+9) { grid-column: 1; grid-row: 9; }
    .lang-window__countries--grid > li:nth-child(12n+10) { grid-column: 1; grid-row: 10; }
    .lang-window__countries--grid > li:nth-child(12n+11) { grid-column: 1; grid-row: 11; }
    .lang-window__countries--grid > li:nth-child(12n+12) { grid-column: 1; grid-row: 12; }
    .lang-window__countries--grid > li:nth-child(n+13) { grid-column: 2; }
    .lang-window__countries--grid > li:nth-child(n+25) { grid-column: 3; }
    .lang-window__countries--grid > li:nth-child(n+37) { grid-column: 4; }
  }
}
.lang-window__countries--mobile {
  display: flex;
  flex-direction: column;
  gap: var(--c3-st-global-distance-space-stack-none);
  margin-block-start: 0;
}


/* li — непосредственные ячейки C3-сетки. */

.lang-window__countries .c3-listItem,
.lang-window__countries .c3-listItem.c3-listItem {
  position: relative;
  display: flex;
  align-items: center;
  inline-size: 100%;
  min-block-size: var(--c3-ot-dimension-300);
  cursor: pointer;
  gap: var(--c3-st-global-distance-space-inline-2xl);
  max-inline-size: none;
  padding-inline: var(--c3-st-global-distance-space-inset-2xl);
  /* Единственный зазор «название → языки» задаёт правая граница label.
     C3’s own column-gap would add another 8 px when the chip row is present. */
  column-gap: 0;
  --c3-listItem-paddingX: 0;
  --sys-color: var(--c3-st-content-foreground-color-neutral-primary);
  color: rgb(var(--c3-st-content-foreground-color-neutral-primary));
  font-family: var(--c3-ot-typography-fontFamily-base), sans-serif;
  font-size: var(--c3-ot-typography-fontSize-size-scale-100);
  line-height: var(--c3-ot-typography-lineHeight-150);
  font-weight: var(--c3-ot-typography-fontWeight-400);
  letter-spacing: var(--c3-ot-typography-tracking-lg);
  transition: color var(--d-sys-transitionDuration-standard) ease;
}

.lang-window__countries .c3-listItem--selected {
  font-weight: var(--c3-ot-typography-fontWeight-500);
}


.lang-window__countries .c3-listItem:focus-visible {
  outline: 2px solid rgb(var(--c3-st-action-border-color-primary-solid-active));
  outline-offset: 2px;
  border-radius: var(--c3-st-selectable-borderRadius-size-xs);
}
.lang-window__countries .c3-listItem:hover,
.lang-window__countries .c3-listItem:focus-visible,
.lang-window__countries .c3-listItem[data-region-hover] {
  --sys-background: transparent;
  --sys-background-opacity: 0;
}

.lang-window__countries .c3-listItem__suffix:empty {
  display: none;
}

.lang-window__countries .c3-listItem .c3-listItem__context {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  column-gap: var(--c3-st-global-distance-space-inline-md);
  inline-size: 100%;
  min-block-size: var(--c3-ot-dimension-300);
  flex-wrap: nowrap;
}
.lang-window__countries .c3-listItem__prefix {
  display: none;
}
.lang-window__countries .c3-listItem__suffix {
  position: absolute;
  inset-block: 0;
  inset-inline: 0 var(--c3-st-global-distance-space-inset-xl);
  grid-column: 1;
  grid-row: 1;
  pointer-events: auto;
  inline-size: fit-content;
  max-inline-size: 100%;
}
/* Зазор 24 px между названием страны и блоком языков. Название не двигается,
   потому что блок позиционирован независимо от его текста. */
.lang-window__countries--grid .c3-listItem__suffix {
  inset-inline-start: auto;
  margin-inline-start: 0;
  padding-inline-start: 0;
}
.lang-window__countries--grid .c3-listItem > .c3-listItem__label {
  margin-inline-start: 0;
  margin-inline-end: var(--c3-ot-dimension-150);
}
.lang-window__countries--grid .c3-listItem > .c3-listItem__label[class] {
  margin-inline-start: 0;
  margin-inline-end: var(--c3-ot-dimension-150);
  flex: 0 0 auto;
  inline-size: max-content;
  max-inline-size: 100%;
  font-family: var(--c3-ot-typography-fontFamily-base), sans-serif;
}
.lang-window__countries--grid .c3-listItem > .c3-listItem__label[class] {
  font-weight: var(--c3-ot-typography-fontWeight-500);
}
/* Точка current — в поле строки (absolute), не участвует в flex и не
   сдвигает левый край текста и блока языков. */
/* Граница относится только к содержимому строки: название и языковой блок.
   Оставшееся место колонки — удобная область наведения, но не часть рамки. */
.lang-window__countries--grid > .c3-listItem[class] {
  inline-size: fit-content;
  min-inline-size: var(--c3-ot-dimension-300);
}


.lang-window__countries .c3-listItem .c3-listItem__label {
  overflow: hidden;
  text-overflow: ellipsis;
  max-inline-size: 100%;
  line-height: inherit;
  white-space: nowrap;
}

.lang-window__countries .c3-listItem__prefix {
  align-self: center;
  display: flex;
  justify-content: flex-start;
  order: -1;
  flex: none;
  min-block-size: var(--sys-height);
}

/* Ширина места под селектор не прыгает при переключении страны. */
.lang-window__countries .c3-listItem__suffix {
  order: 2;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  min-block-size: var(--sys-height);
  inline-size: auto;
  max-inline-size: 100%;
  color: rgb(var(--c3-st-content-foreground-color-neutral-primary));
  font-weight: var(--c3-ot-typography-fontWeight-400);
  text-align: end;
}

.lang-window__options {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  white-space: nowrap;
  font-family: var(--c3-ot-typography-fontFamily-base), sans-serif;
  font-size: var(--c3-ot-typography-fontSize-size-scale-100);
  line-height: var(--c3-ot-typography-lineHeight-150);
  font-weight: var(--c3-ot-typography-fontWeight-400);
}

.lang-window--bare {
  /* The overlay's header row: the title sits in the normal flow (in the same container as
     the tabs and the grid), the close button is lifted to the dialog's top-right corner. */
  /* The close button keeps 40 px from the dialog's right edge (the dialog adds 16 px of its
     own padding, so 24 px here lands the glyph's outer edge on the 40 px line). */
  .lang-window__desktop-header {
    position: absolute;
    inset-block-start: 8px;
    inset-inline-end: 24px;
    block-size: auto;
    margin: 0;
  }
  .lang-window__desktop-header :deep(.c3-button) { margin-right: 0; }
  .lang-window__title {
    position: static;
    inset: auto;
    margin: 0;
    pointer-events: auto;
  }
  background: transparent;
  border-radius: 0;
  box-shadow: none;
  /* A full-screen overlay, not a card: it fills the viewport instead of standing at its
     own 1440 px cap in the middle of the page. Scoped to this variant. */
  inline-size: 100vw;
  max-inline-size: 100vw;
  min-block-size: 100vh;
  margin: 0;
  padding: 16px;
  box-sizing: border-box;
}
@media (min-height: 1px) {
  .lang-window--bare { min-block-size: 100dvh; }
}

.lang-window--mobile {
  inline-size: min(100%, 375px);
  border-radius: 0;
  color: rgb(var(--c3-st-content-foreground-color-neutral-primary));
}

.lang-window--mobile .lang-window__body {
  gap: var(--c3-st-global-distance-space-stack-2xl);
  padding: 0;
}

.lang-window--mobile .lang-window__tabs,
.lang-window--mobile .lang-window__countries {
  padding-inline: var(--c3-st-global-distance-space-inset-2xl);
}

.lang-window__mobile-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--c3-st-global-distance-space-inline-2xl);
  padding-block: var(--c3-st-global-distance-space-stack-2xl) var(--c3-st-global-distance-space-stack-2xl);
  padding-inline-start: var(--c3-st-global-distance-space-inset-2xl);
  padding-inline-end: var(--c3-st-global-distance-space-inset-3xl);
}

.lang-window__mobile-header :deep(.c3-button) {
  margin-inline-end: var(--c3-st-global-distance-space-inline-xs);
}

.lang-window--mobile .lang-window__tabs :deep(.c3-tabsNavigation__list),
.lang-window--mobile .lang-window__tabs :deep(.c3-horizontalScroll) {
  gap: 0;
  scroll-padding-inline-start: var(--c3-st-global-distance-space-inset-2xl);
}

.lang-window--mobile .lang-window__tabs :deep(.c3-tabItem) {
  padding-inline: var(--c3-st-global-distance-space-inset-md);
}

.lang-window--mobile .lang-window__tabs :deep(.c3-tabItem--selected)::before {
  inset-inline: var(--c3-st-global-distance-space-inset-md);
}

.lang-window--mobile .lang-window__countries { margin-block-start: 0; }

.lang-window--mobile .lang-window__countries .c3-listItem,
.lang-window--mobile .lang-window__countries .c3-listItem.c3-listItem {
  min-block-size: var(--c3-ot-dimension-350);
  column-gap: var(--c3-st-global-distance-space-inline-2xl);
}

.lang-window--mobile .lang-window__countries .c3-listItem::after {
  display: none;
}

.lang-window--mobile .lang-window__countries .c3-listItem .c3-listItem__context {
  min-block-size: var(--c3-ot-dimension-350);
}
.lang-window--mobile .lang-window__countries .c3-listItem__prefix {
  display: none;
}
.lang-window__countries--mobile .c3-listItem {
  min-block-size: var(--c3-ot-dimension-350);
  column-gap: var(--c3-st-global-distance-space-inline-2xl);
}
.lang-window--mobile .lang-window__countries .c3-listItem__suffix {
  inset-inline-end: 0;
}

.lang-window--mobile .lang-window__countries .c3-listItem__suffix {
  min-block-size: var(--c3-ot-dimension-350);
  align-items: center;
}

@media (prefers-reduced-motion: reduce) {
  .lang-window__tabs :deep(.c3-tabItem),
  .lang-window__countries .c3-listItem { transition: none; }
}
</style>

<style lang="scss">
/* C3 ListItem styling; state is bound to the current country, not the last hover. */
.lang-window__countries--grid { min-inline-size: 0; }
.lang-window__countries--grid > li.c3-listItem { border-radius: var(--c3-st-selectable-borderRadius-size-md); margin: 0; }
.lang-window__countries--grid > li.c3-listItem[data-state='default'] {
  box-shadow: none;
}
.lang-window__countries--grid > li.c3-listItem[data-state='hover'] {
  box-shadow: inset 0 0 0 var(--c3-ot-dimension-6) rgb(var(--c3-st-content-border-color-neutral-onsubtle));
}
.lang-window__countries--grid > li.c3-listItem[data-state='current'] {
  box-shadow: inset 0 0 0 var(--c3-ot-dimension-6) rgb(var(--c3-st-content-foreground-color-primary-primary));
  background-color: rgb(var(--c3-st-content-background-color-default-solid-normal));
}
.lang-window__countries--grid > li.c3-listItem[data-state] > .c3-listItem__label {
  color: rgb(var(--c3-st-content-foreground-color-neutral-primary));
  font-weight: var(--c3-ot-typography-fontWeight-400);
}
.lang-window__countries--grid > li.c3-listItem[data-state='current'] > .c3-listItem__label {
  color: rgb(var(--c3-st-content-foreground-color-primary-primary)) !important;
  font-weight: var(--c3-ot-typography-fontWeight-500);
}
.lang-window__countries--grid > li.c3-listItem[data-state='current'] > .c3-listItem__label.c3-listItem__label {
  color: rgb(var(--c3-st-content-foreground-color-primary-primary)) !important;
  --sys-color-opacity: 1;
  --sys-color-opacity-custom: 1;
}
.lang-window__countries--grid > li.c3-listItem[data-state='current'] > .lang-window__marker {
  position: absolute;
  inset-block-start: 50%;
  inset-inline-start: var(--c3-st-global-distance-space-inset-xl);
  transform: translateY(-50%);
  flex: none;
  display: block;
  inline-size: var(--c3-ot-dimension-50);
  block-size: var(--c3-ot-dimension-50);
  border-radius: var(--c3-st-selectable-borderRadius-size-pill);
  background-color: rgb(var(--c3-st-action-background-color-negative-select));
}

</style>

<style>
/* C3HorizontalScroll передаётся как слот, поэтому у него нет scoped-метки
   родителя. Сдвигаем весь ряд вкладок по роли tablist без scoped-префикса. */
.lang-window .lang-window__tabs[role='tablist'] {
  margin-inline: 0 !important;
  padding-inline-start: var(--c3-ot-dimension-50) !important;
  inline-size: auto;
  /* C3 tabs растягивает соседние кнопки на всю строку. Между их рамками —
     ровно 20 px, а не 12 px, как между неокрашенными частями внутренних padding. */
  gap: var(--c3-st-global-distance-space-inline-xl) !important;
}
.lang-window .lang-window__tabs[role='tablist'] > [role='tab'] {
  margin-inline: 0 !important;
  /* Внутренний padding каждой вкладки равен 16 px. Чтобы между соседними
     текстами было 20 px, между их рамками нужно 16 + 16 + 20 = 52 px. */
  gap: 52px !important;
  column-gap: 52px !important;
  row-gap: 0 !important;
}
</style>


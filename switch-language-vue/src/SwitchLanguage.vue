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
import LanguageOptions, { languageOptions } from './LanguageOptions.vue'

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
})

const emit = defineEmits(['update:open', 'update:modelValue', 'change'])

const dialog = ref(null)
let tabsListElement
const region = ref(props.initialRegion)
const current = computed(() =>
  resolveOption({ regions: props.regions, ...props.modelValue }))
const activeRegion = computed(() =>
  props.regions.some(item => item.id === region.value) ? region.value : props.regions[0]?.id)
const countries = computed(() =>
  props.regions.find(item => item.id === activeRegion.value)?.countries ?? [])
const columns = computed(() => [0, 1, 2].map(offset => countries.value.filter((_, i) => i % 3 === offset)))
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

function isClickEvent(x) {
  return typeof x === 'object' && x !== null && typeof x.target?.closest === 'function'
}
function syncLocale(next) {
  if (isClickEvent(next)) next = next.target.closest('[data-lang-code]')?.dataset.langCode ?? next.target.closest('[lang]')?.lang ?? next.currentTarget?.lang
  if (typeof next !== 'string') return
  const value = { country: props.modelValue.country, region: props.modelValue.region, language: next, direction: TEXT_DIRECTIONS[next] ?? 'ltr' }
  emit('update:modelValue', value)
  if (next !== current.value.language) emit('change', value)
}

function selectCountry(option, nativeEvent) {
  if (isClickEvent(nativeEvent)) return
  if (isClickEvent(option)) {
    // C3@0.100.5 передаёт DOM Event: в composePath события ещё есть нужная
    // страна. Fallback по rect — только для программного click без координат.
    const row = option.composedPath().find(node => node?.matches?.('.lang-window__countries [data-value]'))
    const x = option.clientX
    const y = option.clientY
    if (!Number.isFinite(x) || !Number.isFinite(y)) return
    const rowCode = row?.getAttribute('data-value')
    option = countries.value.find(country => country.code === rowCode || (
      !rowCode && dialog.value?.querySelectorAll(`.lang-window__countries [data-value="${country.code}"]`).some(el => {
        const box = el.getBoundingClientRect()
        return y >= box.top && y < box.bottom && x >= box.left && x < box.right
      })
    ))
  }
  if (option && typeof option === 'object' && !('code' in option) && 'value' in option) option = option.value
  if (typeof option === 'string') option = countries.value.find(country => country.code === option)
  if (!option?.code) return
  const value = props.modelValue
  if (option.code === value.country) return
  const next = {
    country: option.code, region: activeRegion.value,
    language: option.translations?.[0]?.value ?? value.language,
  }
  next.direction = TEXT_DIRECTIONS[next.language] ?? 'ltr'
  emit('update:modelValue', next)
  emit('change', next)
}

// В C3 0.100.5 обработчик нативного клика TabItem не пробрасывает data-value.
// Используем data-value и добавляем клавиатурную навигацию по ARIA tabs.
function selectRegion(event, value) {
  const target = isClickEvent(event) ? event.target : typeof event === 'string' ? null : event?.originalEvent?.target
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
  clickObserver.observe(tabsListElement, { childList: true, subtree: true })
})
onBeforeUnmount(() => clickObserver?.disconnect())
const tabs = computed(() => props.regions.map(r => ({ label: r.label, value: r.id })))

watch(() => activeRegion.value, () => {
  if (props.open) tabScrollPending.value = true
})
const tabScrollPending = ref(false)
watch([() => props.open, phone, () => props.regions], async () => {
  await nextTick()
  tabsListElement = dialog.value?.querySelector('.lang-window__tabs')
  if (tabsListElement?.isConnected) {
    tabsListElement.querySelector('.c3-horizontalScroll')?.setAttribute('aria-label', props.title)
    clickObserver?.disconnect()
    clickObserver?.observe(tabsListElement, { childList: true, subtree: true })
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
    class="lang-window lang-dialog" :class="{ 'lang-window--mobile': phone }"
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
          <span v-if="brand" class="lang-window__brand" role="img" aria-label="Coral Club" v-html="brand" />
          <C3Button ghost size="lg" icon-only icon="x-md" rounded-full :aria-label="closeLabel" @click="emit('update:open', false)"><template #label /></C3Button>
        </header>
        <h2 class="lang-window__title c3-font--heading--xs">{{ title }}</h2>
      </template>
      <C3TabsNavigation
        @keydown="onTabsKeydown"
        class="lang-window__tabs"
        :list="phone && tabs.length > 3 ? tabs.slice(2) : tabs"
        :selected="activeRegion"
        divider
      />
      <ul v-if="phone" class="lang-window__countries" :dir="direction" :lang="lang" role="list">
        <C3ListItem
          v-for="country in countries"
          :key="country.code"
          tag="li"
          :label="country.label"
          :value="country.code"
          :selected="country.code === modelValue.country"
          :style="{ '--lang-item-columns': Math.max(1, country.translations?.length ?? 2) }"
          @click.capture="selectCountry"
        >
          <template #suffix>
            <span class="lang-window__mobile-options">
              <template v-for="(option, index) in country.translations" :key="option.value">
                <span v-if="index" class="lang-window__separator" aria-hidden="true">|</span>
                <span v-if="country.code === modelValue.country" class="lang-window__mobile-choice">
                  <input class="lang-window__mobile-control" type="radio"
                    name="mobile-language" :value="option.value" :checked="option.value === modelValue.language"
                    :aria-label="`${formatLanguage(option, option.value)}, ${country.label}`"
                    @change="syncLocale(option.value)">
                  <span class="lang-window__mobile-choice-label"
                    :class="{ 'lang-window__choice--active': option.value === modelValue.language }">{{ option.short }}</span>
                </span>
                <span v-else>{{ option.short }}</span>
              </template>
            </span>
          </template>
        </C3ListItem>
      </ul>
      <div v-else class="lang-window__countries lang-window__countries--grid">
        <ul v-for="(column, columnIndex) in columns"
          :key="columnIndex" class="lang-window__column" :dir="direction" :lang="lang" role="list">
          <C3ListItem
            v-for="country in column"
            :key="country.code"
            tag="li"
            :label="country.label"
            :value="country.code"
            :selected="country.code === modelValue.country"
            :style="{ '--lang-item-columns': Math.max(1, country.translations?.length ?? 2) }"
            @click.capture="selectCountry"
          >
            <template #prefix>
              <span class="lang-window__marker">
                <span v-if="country.code === modelValue.country && country.featured" class="lang-window__dot" aria-hidden="true" />
              </span>
            </template>
            <template #suffix>
              <LanguageOptions
                v-if="country.code === modelValue.country && country.translations?.length"
                class="lang-window__options" :lang="lang" dir="ltr" :name="`language-${country.code}`"
                :options="languageOptions({ regions, country: activeRegion, value: country.code, language: modelValue.language })"
                :label="option => `${formatLanguage(option, option.value)}, ${country.label}`"
                @pick="syncLocale($event)"
              />
            </template>
          </C3ListItem>
        </ul>
      </div>
    </div>
  </dialog>
</template>

<style scoped lang="scss">
@use '@coralclub/c3/ui-properties' as ui;

.lang-window {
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
  gap: var(--c3-st-global-distance-space-stack-4xl);
  inline-size: 100%;
  min-inline-size: 0;
  block-size: auto;
  padding: var(--c3-st-global-distance-space-inset-6xl) var(--c3-st-global-distance-space-inset-8xl)
    var(--c3-st-global-distance-space-inset-9xl) var(--c3-st-global-distance-space-inset-5xl);
}

.lang-window__desktop-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--c3-st-global-distance-space-inline-2xl);
  block-size: var(--c3-ot-dimension-350);
  flex: none;
}

.lang-window__desktop-header :deep(.c3-button) {
  margin-block-end: var(--c3-st-global-distance-space-inset-xs);
  margin-inline-end: calc(var(--c3-st-global-distance-space-inset-2xl) * -1);
}

.lang-window__brand {
  display: flex;
  max-inline-size: 100%;
  block-size: var(--c3-ot-dimension-175);
  inline-size: var(--c3-ot-dimension-1000);
  margin-block-start: var(--c3-st-global-distance-space-inset-xs);
  color: rgb(var(--c3-st-content-foreground-color-neutral-secondary));
}
.lang-window__brand :deep(svg) {
  display: block;
  max-inline-size: var(--c3-ot-dimension-1500);
  block-size: auto;
  inline-size: 100%;
  aspect-ratio: auto;
}

.lang-window__title {
  margin: 0;
  margin-block-start: var(--c3-st-global-distance-space-stack-6xl);
  text-align: start;
}

.lang-window__tabs {
  --c3-tabItem-indicator-height: var(--c3-st-global-distance-space-inline-xs);
  --c3-tabItem-indicator-top: auto;
  --c3-tabItem-paddingX: var(--c3-st-global-distance-space-inset-xl);
  --c3-tabItem-paddingY: var(--c3-st-global-distance-space-inset-lg);
  min-inline-size: 0;
}

.lang-window__tabs :deep(.c3-tabsNavigation__list),
.lang-window__tabs :deep(.c3-horizontalScroll) {
  gap: var(--c3-st-global-distance-space-inline-2xl);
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

.lang-window__countries {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--c3-st-global-distance-space-inline-6xl);
  min-inline-size: 0;
  margin: var(--c3-st-global-distance-space-stack-2xl) 0 0;
  padding: 0;
  list-style: none;
}

.lang-window__column {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  gap: var(--c3-st-global-distance-space-stack-none);
}

.lang-window__countries :deep(.c3-listItem),
.lang-window__countries :deep(.c3-listItem.c3-listItem) {
  inline-size: 100%;
  min-block-size: var(--c3-ot-dimension-300);
  gap: var(--c3-st-global-distance-space-inline-2xl);
  max-inline-size: none;
  padding-inline: 0;
  column-gap: var(--c3-st-global-distance-space-inline-md);
  --c3-listItem-paddingX: 0;
  --sys-color: var(--c3-st-content-foreground-color-neutral-primary);
  color: rgb(var(--sys-color));
  font-family: var(--c3-ot-typography-fontFamily-base), sans-serif;
  font-size: var(--c3-ot-typography-fontSize-size-scale-100);
  line-height: var(--c3-ot-typography-lineHeight-150);
  font-weight: var(--c3-ot-typography-fontWeight-400);
  letter-spacing: var(--c3-ot-typography-tracking-lg);
  transition: color var(--d-sys-transitionDuration-standard) ease;
}

.lang-window__countries :deep(.c3-listItem--selected) {
  --sys-color: var(--c3-st-content-foreground-color-primary-primary);
  font-weight: var(--c3-ot-typography-fontWeight-500);
}

.lang-window__countries :deep(.c3-listItem:focus-visible) {
  outline: 2px solid rgb(var(--c3-st-action-border-color-primary-solid-active));
  outline-offset: 2px;
  border-radius: var(--c3-st-selectable-borderRadius-size-xs);
}
.lang-window__countries :deep(.c3-listItem--selected:hover),
.lang-window__countries :deep(.c3-listItem--selected:focus-visible) {
  --sys-background: transparent;
  --sys-background-opacity: 0;
}

.lang-window__countries :deep(.c3-listItem .c3-listItem__context) {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  column-gap: var(--c3-st-global-distance-space-inline-md);
  inline-size: 100%;
  min-block-size: var(--c3-ot-dimension-300);
  flex-wrap: nowrap;
}
.lang-window__countries :deep(.c3-listItem__prefix) {
  position: absolute;
  inset-block: 0;
  inset-inline-start: 0;
  inline-size: var(--c3-ot-dimension-50);
  grid-row: 1;
  align-items: center;
  display: flex;
  justify-content: flex-start;
}
.lang-window__countries :deep(.c3-listItem__label) {
  position: static;
  grid-column: 1;
  grid-row: 1;
}
.lang-window__countries :deep(.c3-listItem__suffix) {
  position: absolute;
  inset-block: 0;
  inset-inline-end: 0;
  grid-column: 1;
  grid-row: 1;
}

.lang-window__countries :deep(.c3-listItem .c3-listItem__label) {
  overflow: hidden;
  text-overflow: ellipsis;
  max-inline-size: 100%;
  line-height: inherit;
  white-space: nowrap;
}

.lang-window__countries :deep(.c3-listItem__prefix) {
  align-self: center;
  display: flex;
  justify-content: flex-start;
  order: -1;
  flex: none;
  min-block-size: var(--sys-height);
}

/* Ширина места под селектор не прыгает при переключении страны. */
.lang-window__countries :deep(.c3-listItem__suffix) {
  order: 2;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  min-block-size: var(--sys-height);
  inline-size: calc(var(--lang-item-columns) * var(--c3-ot-dimension-300) + (var(--lang-item-columns) - 1) * var(--c3-ot-dimension-100));
  max-inline-size: 100%;
  color: rgb(var(--c3-st-content-foreground-color-neutral-primary));
  font-weight: var(--c3-ot-typography-fontWeight-400);
  text-align: end;
}

.lang-window__options,
.lang-window__mobile-options {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--c3-st-global-distance-space-inline-lg);
  white-space: nowrap;
  font-size: var(--c3-ot-typography-fontSize-size-scale-100);
  line-height: var(--c3-ot-typography-lineHeight-150);
  font-weight: var(--c3-ot-typography-fontWeight-400);
}

.lang-window__separator {
  color: rgb(var(--c3-st-content-foreground-color-neutral-primary));
  font-weight: var(--c3-ot-typography-fontWeight-400);
}
.lang-window__separator,
.lang-window__mobile-options .lang-window__choice {
  text-decoration-thickness: var(--c3-ot-dimension-6);
  text-underline-offset: var(--c3-st-global-distance-space-inset-sm);
}

.lang-window__choice {
  text-decoration: underline dotted;
  text-underline-offset: var(--c3-st-global-distance-space-inset-sm);
  color: rgb(var(--c3-st-content-foreground-color-neutral-primary));
  font-size: var(--c3-ot-typography-fontSize-size-scale-100);
  line-height: var(--c3-ot-typography-lineHeight-150);
  font-weight: var(--c3-ot-typography-fontWeight-400);
}

.lang-window__countries :deep(.c3-listItem) .lang-window__choice {
  --c3-button-padding: 0;
  --sys-color: var(--c3-st-content-foreground-color-neutral-primary) !important;
  --sys-color-opacity-custom: 1 !important;
  text-transform: none;
  font-size: var(--c3-ot-typography-fontSize-size-scale-100);
  line-height: var(--c3-ot-typography-lineHeight-150);
  font-weight: var(--c3-ot-typography-fontWeight-400);
  letter-spacing: var(--c3-ot-typography-tracking-lg);
  text-decoration: none;
  text-underline-offset: var(--c3-st-global-distance-space-inset-sm);
}

.lang-window__countries :deep(.c3-listItem) .lang-window__choice--active {
  --sys-color: var(--c3-st-content-foreground-color-negative-primary) !important;
}

.lang-window__dot {
  display: block !important;
  inline-size: var(--c3-ot-dimension-50);
  block-size: var(--c3-ot-dimension-50);
  border-radius: var(--c3-st-selectable-borderRadius-size-pill);
  background-color: rgba(var(--c3-st-content-foreground-color-negative-primary), var(--c3-st-content-foreground-color-negative-primary-opacity, 1));
}

.lang-window__countries :deep(.c3-listItem .c3-listItem__suffix:empty) {
  display: none;
}

.lang-window__countries :deep(.c3-listItem__context) .lang-window__mobile-options {
  margin-inline-start: auto;
}

.lang-window__mobile-options .lang-window__choice,
.lang-window__options .lang-window__choice {
  padding: 0;
  border: 0;
  background-color: transparent;
  cursor: pointer;
  font-family: inherit;
  text-decoration-thickness: var(--c3-ot-dimension-6);
  text-decoration-line: underline;
  text-decoration-style: dotted;
}

.lang-window__choice:focus-visible {
  outline: 2px solid rgb(var(--c3-st-action-border-color-primary-solid-active));
  outline-offset: 2px;
  border-radius: var(--c3-st-selectable-borderRadius-size-xs);
}
.lang-window__mobile-choice {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.lang-window__mobile-control {
  position: absolute;
  inset: 0;
  margin: 0;
  inline-size: 100%;
  block-size: 100%;
  opacity: 0;
  cursor: pointer;
}
.lang-window__mobile-choice-label {
  color: rgb(var(--c3-st-content-foreground-color-neutral-primary));
  pointer-events: none;
  text-decoration: underline dotted;
  text-decoration-thickness: var(--c3-ot-dimension-6);
  text-underline-offset: var(--c3-st-global-distance-space-inset-sm);
}
.lang-window__mobile-choice-label.lang-window__choice--active {
  color: rgb(var(--c3-st-content-background-color-negative-explicit));
}
.lang-window__mobile-control:focus-visible + .lang-window__mobile-choice-label {
  outline: 2px solid rgb(var(--c3-st-action-border-color-primary-solid-active));
  outline-offset: 2px;
  border-radius: var(--c3-st-selectable-borderRadius-size-xs);
}

.lang-window--mobile .lang-window__countries :deep(.c3-listItem__suffix) {
  inline-size: auto;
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
  gap: var(--c3-st-global-distance-space-inline-xl);
  scroll-padding-inline-start: var(--c3-st-global-distance-space-inset-2xl);
}

.lang-window--mobile .lang-window__tabs :deep(.c3-tabItem) {
  padding-inline: var(--c3-st-global-distance-space-inset-md);
}

.lang-window--mobile .lang-window__tabs :deep(.c3-tabItem--selected)::before {
  inset-inline: var(--c3-st-global-distance-space-inset-md);
}

.lang-window--mobile .lang-window__countries {
  display: flex;
  flex-direction: column;
  margin-block-start: 0;
  gap: var(--c3-st-global-distance-space-stack-none);
}

.lang-window--mobile .lang-window__countries :deep(.c3-listItem),
.lang-window--mobile .lang-window__countries :deep(.c3-listItem.c3-listItem) {
  min-block-size: var(--c3-ot-dimension-350);
  column-gap: var(--c3-st-global-distance-space-inline-2xl);
}

.lang-window--mobile .lang-window__countries :deep(.c3-listItem)::after {
  display: none;
}

.lang-window--mobile .lang-window__countries :deep(.c3-listItem .c3-listItem__context) {
  min-block-size: var(--c3-ot-dimension-350);
}
.lang-window--mobile .lang-window__countries :deep(.c3-listItem__prefix) {
  display: none;
}
.lang-window--mobile .lang-window__countries :deep(.c3-listItem__suffix) {
  inset-inline-end: 0;
}

.lang-window--mobile .lang-window__countries :deep(.c3-listItem__suffix) {
  min-block-size: var(--c3-ot-dimension-350);
  align-items: center;
}

@media (prefers-reduced-motion: reduce) {
  .lang-window__tabs :deep(.c3-tabItem),
  .lang-window__countries :deep(.c3-listItem) { transition: none; }
}
</style>

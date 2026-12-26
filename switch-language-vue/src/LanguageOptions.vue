<script>
export const languageOptions = ({ regions, country, value, language }) => {
  const countryOption = regions.find(item => item.id === country)?.countries.find(item => item.code === value)
  const list = countryOption?.translations ?? (countryOption ? [{ value: countryOption.code, label: countryOption.label }] : [])
  return list.map(option => ({ ...option, active: option.value === language }))
}
</script>
<script setup>
import { computed } from 'vue'
// Отдельный выбор языка внутри строки Coral Club. Чекбокс нативный: C3ListItem
// поглощает нативный click, а его события не должны менять выбранную страну.
const emit = defineEmits(['pick'])
const props = defineProps({ options: { type: Array, required: true }, label: { type: Function, required: true }, name: { type: String, required: true }, inline: Boolean })
const activeValue = computed(() => props.options.find(option => option.active)?.value)
</script>
<template>
  <span class="lang-options">
    <template v-for="(option, index) in options" :key="option.value">
      <span v-if="index" class="lang-options__separator" aria-hidden="true">|</span>
      <label class="lang-options__choice"
        :data-lang-code="option.value"
        :class="{ 'lang-options__choice--active': option.active }"
        :lang="option.value">
        <input v-if="options.length > 1 && option.value !== activeValue" class="lang-options__control" type="checkbox"
          :name="name" :value="option.value" :checked="option.active"
          :aria-label="label(option)" @input="emit('pick', option.value)">
        <input v-else-if="option.value === activeValue" class="lang-options__control"
          :type="inline ? 'radio' : 'checkbox'" :name="inline ? 'mobile-language' : name" :value="option.value" checked
          @change="emit('pick', option.value)"
          :aria-label="label(option)">
        <span>{{ option.short }}</span>
      </label>
    </template>
  </span>
</template>
<style scoped>
.lang-options {
  display: inline-flex;
  align-items: center;
  gap: var(--c3-st-global-distance-space-inline-lg);
  white-space: nowrap;
  font-size: var(--c3-ot-typography-fontSize-size-scale-100);
  line-height: var(--c3-ot-typography-lineHeight-150);
  font-weight: var(--c3-ot-typography-fontWeight-400);
}
.lang-options__separator { color: rgb(var(--c3-st-content-foreground-color-neutral-primary)); }
.lang-options__choice {
  color: rgb(var(--c3-st-content-foreground-color-neutral-primary));
  font: inherit;
  position: relative;
  text-transform: none;
  cursor: pointer;
  user-select: none;
  text-decoration: underline dotted;
  text-decoration-thickness: var(--c3-ot-dimension-6);
  text-underline-offset: var(--c3-st-global-distance-space-inset-sm);
}
.lang-options__control {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  margin: 0;
  opacity: 0;
}
.lang-options__control + span {
  pointer-events: none;
}
.lang-options__choice--active {
  color: rgb(var(--c3-st-content-foreground-color-negative-primary));
}
.lang-options__choice:has(.lang-options__control:not(:disabled)) {
  cursor: pointer;
}
.lang-options__choice:has(.lang-options__control:disabled) {
  cursor: default;
}
.lang-options__choice:has(.lang-options__control:focus-visible) {
  outline: 2px solid rgb(var(--c3-st-action-border-color-primary-solid-active));
  outline-offset: 2px;
  border-radius: var(--c3-st-selectable-borderRadius-size-xs);
}
</style>

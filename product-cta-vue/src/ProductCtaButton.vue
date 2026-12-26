<script setup>
// Real C3Button: its own hover, active and keyboard focus states, not a visual copy.
// The intent can be set by the parent (primary); C3 uses the current action palette.
const props = defineProps({
  label: { type: String, required: true },
  icon: { type: String, required: true },
})
const emit = defineEmits(['click'])
</script>

<template>
  <!-- Use the C3 Button and its icon sizing, interaction and focus states. -->
  <C3Button class="product-cta__action" primary size="sm" rounded-full :icon="props.icon" :label="props.label" @click="emit('click', $event)" />
</template>

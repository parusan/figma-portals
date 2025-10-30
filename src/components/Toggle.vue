<template>
  <button
    @click="props.onToggle"
    :class="[
      'relative inline-flex items-center px-0.5 w-8 h-5 rounded-lg transition-colors duration-200 ease-in-out',
      props.isToggled ? 'bg-figma-bg-brand' : 'bg-figma-bg-tertiary'
    ]"
    :aria-pressed="props.isToggled"
    role="switch"
  >
    <span
      :class="[
        'inline-block w-4 h-4 bg-white rounded-lg shadow-sm transform transition-transform duration-200 ease-in-out',
        props.isToggled ? 'translate-x-3' : 'translate-x-0'
      ]"
    />
  </button>
</template>

<script setup>
// Props
const props = defineProps({
  isToggled: {
    type: Boolean,
    required: true
  },
  onToggle: {
    type: Function,
    required: true
  }
})

</script>
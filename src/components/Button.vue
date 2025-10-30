<script setup>

  const props = defineProps({
    label: String,
    iconOnly: Boolean,
    size: String,
    variant: String,
    addon: Boolean, // Used for buttons on the side of other buttons like dropdown buttons
    disabled: Boolean
})


</script>

<template>
  <button 
    class="text-xs max-w-60 py-0 rounded-md flex flex-row gap-x-2 items-center justify-center cursor-pointer hover:brightness-90 active:brightness-90"
  :class="[
      props.size === 'S'? 'h-6 min-w-6' : props.size === 'L' ? 'h-12 min-w-12' : 'h-8 min-w-8',
      props.iconOnly && props.size === 'S' ? 'w-6': props.iconOnly && props.size === 'L' ? 'w-12': '',
      props.variant === 'secondary' ? 'bg-figma-bg-secondary text-figma-text' : props.variant ==='tertiary' ? 'bg-transparent text-figma-text' : props.variant ==='outline' ? 'bg-figma-bg text-figma-text border border-border' : 'bg-figma-bg-brand text-figma-text-onbrand', 
      props.iconOnly ? 'px-0' : props.size === 'S' ? 'px-2' : 'px-4' ,
      props.disabled? 'opacity-30 pointer-events-none ': '']">
    <slot></slot>
</button>
</template>

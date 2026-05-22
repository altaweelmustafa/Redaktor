<template>
  <button
    @click="$emit('click')"
    :title="title"
    :style="{
      width: '32px',
      height: '32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '6px',
      border: 'none',
      cursor: 'pointer',
      background: active ? '#111827' : 'none',
      color: active ? 'white' : '#4b5563',
      transition: 'background 0.1s, color 0.1s',
      flexShrink: 0,
    }"
    @mouseover="hovered = true"
    @mouseleave="hovered = false"
  >
    <slot />
  </button>
</template>

<script setup>
import { ref } from 'vue'
defineProps({ active: Boolean, title: String })
defineEmits(['click'])
const hovered = ref(false)
</script>

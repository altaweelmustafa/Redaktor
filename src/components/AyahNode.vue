<template>
  <node-view-wrapper as="span" class="ayah-inline" contenteditable="false">

    <!-- Tooltip -->
    <span v-if="showTooltip" class="ayah-tooltip">
      <span class="tooltip-surah">{{ surahName || '...' }}</span>
      <span class="tooltip-sep">·</span>
      <span class="tooltip-ayah">آية {{ node.attrs.ayah }}</span>
    </span>

    <span
      class="ayah-text"
      @mouseenter="onHover"
      @mouseleave="showTooltip = false"
    >{{ node.attrs.text || '...' }}</span>

    <span class="ayah-ref">{{ node.attrs.surah }}:{{ node.attrs.ayah }}</span>

  </node-view-wrapper>
</template>

<script setup>
import { ref } from 'vue'
import { NodeViewWrapper } from '@tiptap/vue-3'

const props = defineProps({ node: Object, updateAttributes: Function })

const showTooltip = ref(false)
const surahName   = ref(null)
const cache       = {}

async function onHover() {
  showTooltip.value = true
  const surahId = props.node.attrs.surah
  if (!surahId) return
  if (cache[surahId]) { surahName.value = cache[surahId]; return }
  try {
    const res  = await fetch(
      `${window.__API_BASE__}/surah/${surahId}`,
      { headers: { 'x-api-key': window.__API_KEY__ } }
    )
    const data = await res.json()
    const name = data.name_arabic || `سورة ${surahId}`
    cache[surahId] = name
    surahName.value = name
  } catch {
    surahName.value = `سورة ${surahId}`
  }
}
</script>

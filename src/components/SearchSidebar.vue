<template>
  <div class="w-72 border-l border-gray-200 bg-white flex flex-col flex-shrink-0 h-full" dir="rtl">

    <!-- Header -->
    <div class="flex items-center justify-between px-4 py-3 border-b border-gray-200" dir="ltr">
      <span class="text-sm font-semibold text-gray-700">Search Ayat</span>
      <button @click="$emit('close')" class="text-gray-400 hover:text-gray-700 transition-colors">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>

    <!-- Search input -->
    <div class="px-4 py-3 border-b border-gray-100">
      <div class="relative">
        <input
          v-model="query"
          @input="onInput"
          type="text"
          placeholder="ابحث بكلمة عربية..."
          class="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300 bg-gray-50"
          style="font-family:'Amiri',serif; font-size:1rem; direction:rtl; text-align:right"
        />
        <svg v-if="loading" class="absolute left-3 top-1/2 -translate-y-1/2 animate-spin text-gray-400" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
      </div>
      <p class="text-xs text-gray-400 mt-1.5 text-right">Type Arabic text to search your Quran API</p>
    </div>

    <!-- Results -->
    <div class="flex-1 overflow-y-auto">
      <div v-if="results.length === 0 && query && !loading" class="px-4 py-8 text-center text-sm text-gray-400">
        No results found
      </div>

      <div v-if="!query" class="px-4 py-8 text-center text-sm text-gray-400">
        Start typing to search
      </div>

      <div
        v-for="ayah in results"
        :key="ayah.id"
        class="px-4 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer group transition-colors"
        @click="insertResult(ayah)"
      >
        <!-- Ref -->
        <div class="flex items-center justify-between mb-1.5" dir="ltr">
          <span class="text-xs text-gray-400">{{ ayah.surah_id }}:{{ ayah.ayah_number }}</span>
          <span class="text-xs text-amber-600 opacity-0 group-hover:opacity-100 transition-opacity">Insert ↩</span>
        </div>
        <!-- Text -->
        <p class="text-right leading-loose text-gray-800" style="font-family:'Scheherazade New',serif; font-size:1.1rem; direction:rtl">
          {{ ayah.text_uthmani }}
        </p>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({ apiBase: String, apiKey: String })
const emit  = defineEmits(['insert', 'close'])

const query   = ref('')
const results = ref([])
const loading = ref(false)
let debounce  = null

function onInput() {
  clearTimeout(debounce)
  if (!query.value.trim()) { results.value = []; return }
  debounce = setTimeout(search, 400)
}

async function search() {
  loading.value = true
  try {
    const res = await fetch(
      `${props.apiBase}/search?q=${encodeURIComponent(query.value)}&limit=20`,
      { headers: { 'x-api-key': props.apiKey } }
    )
    results.value = await res.json()
  } catch {
    results.value = []
  } finally {
    loading.value = false
  }
}

function insertResult(ayah) {
  emit('insert', ayah.text_uthmani, { surah: ayah.surah_id, ayah: ayah.ayah_number })
}
</script>

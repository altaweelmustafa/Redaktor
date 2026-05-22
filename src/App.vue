<template>
  <div class="min-h-screen w-screen bg-white flex flex-col overflow-hidden">

    <header class="flex items-center justify-between border-b border-gray-200 flex-shrink-0" style="padding: 12px 32px;" dir="ltr">
      <h1 class="text-lg font-bold tracking-tight text-gray-900">redaktor</h1>
      <div class="flex items-center gap-2">
        <button
          @click="clearDocument"
          style="padding:8px 16px;font-size:14px;font-weight:500;background:none;color:#6b7280;border:1px solid #e5e7eb;border-radius:8px;cursor:pointer;font-family:'Inter',sans-serif;"
        >
          New
        </button>
        <ExportMenu @export="handleExport" />
      </div>
    </header>

    <Toolbar
      v-if="editor"
      :editor="editor"
      @fontSizeChange="fontSize = $event"
      @toggleSidebar="sidebarOpen = !sidebarOpen"
    />

    <div class="flex flex-1 overflow-hidden" dir="ltr">
      <SearchSidebar
        v-if="sidebarOpen"
        :apiBase="API_BASE"
        :apiKey="API_KEY"
        @insert="insertAyah"
        @close="sidebarOpen = false"
      />
      <EditorArea :editor="editor" :fontSize="fontSize" />
    </div>

  </div>
</template>

<script setup>
import { ref, onBeforeUnmount } from 'vue'
import { useEditor } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import { AyahExtension } from './extensions/AyahExtension.js'
import { exportToPDF } from './utils/exportPDF.js'

import Toolbar       from './components/Toolbar.vue'
import EditorArea    from './components/EditorArea.vue'
import ExportMenu    from './components/ExportMenu.vue'
import SearchSidebar from './components/SearchSidebar.vue'

const API_BASE    = 'http://100.105.90.110:8000/v1'
const API_KEY     = import.meta.env.VITE_API_KEY
const STORAGE_KEY = 'redaktor-content'

const fontSize    = ref(20)
const sidebarOpen = ref(false)

const editor = useEditor({
  extensions: [
    StarterKit,
    Underline,
    TextAlign.configure({ types: ['heading', 'paragraph'] }),
    AyahExtension,
  ],
  content: JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || '<p></p>',
  onUpdate({ editor }) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(editor.getJSON()))
  },
  editorProps: {
    attributes: { 'data-placeholder': 'Start writing...' },
  },
  onCreate({ editor }) {
    window.__editorView__ = editor.view
    window.__API_BASE__   = API_BASE
    window.__API_KEY__    = API_KEY
  }
})

function insertAyah(text, ref) {
  if (!editor.value) return
  editor.value.chain().focus().insertContent({
    type: 'ayahNode',
    attrs: { text, surah: ref.surah, ayah: ref.ayah }
  }).run()
}

function clearDocument() {
  if (confirm('Start a new document? Current content will be cleared.')) {
    localStorage.removeItem(STORAGE_KEY)
    editor.value.commands.setContent('<p></p>')
  }
}

async function handleExport(format) {
  if (!editor.value) return
  if (format === 'json') {
    const blob = new Blob(
      [JSON.stringify(editor.value.getJSON(), null, 2)],
      { type: 'application/json' }
    )
    const url = URL.createObjectURL(blob)
    const a   = Object.assign(document.createElement('a'), { href: url, download: 'article.json' })
    a.click()
    URL.revokeObjectURL(url)
  } else if (format === 'pdf') {
    await exportToPDF()
  }
}

onBeforeUnmount(() => editor.value?.destroy())
</script>

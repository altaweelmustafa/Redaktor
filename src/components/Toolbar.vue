<template>
  <div style="position:sticky;top:0;z-index:10;background:white;border-bottom:1px solid #e5e7eb;flex-shrink:0;">

    <!-- Main toolbar row -->
    <div style="display:flex;align-items:center;gap:2px;padding:6px 12px;flex-wrap:wrap;" dir="ltr">

      <!-- Heading select -->
      <div style="position:relative;margin-right:4px;">
        <select
          @change="setHeading($event.target.value)"
          style="appearance:none;font-size:13px;color:#374151;border:1px solid #e5e7eb;border-radius:6px;padding:5px 28px 5px 10px;background:white;cursor:pointer;outline:none;font-family:'Inter',sans-serif;"
        >
          <option value="0">Paragraph</option>
          <option value="1">Heading 1</option>
          <option value="2">Heading 2</option>
          <option value="3">Heading 3</option>
        </select>
        <svg style="position:absolute;right:8px;top:50%;transform:translateY(-50%);pointer-events:none;color:#9ca3af;" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
      </div>

      <Sep />

      <!-- Lists -->
      <Btn @click="editor.chain().focus().toggleBulletList().run()" :active="editor.isActive('bulletList')" title="Bullet List">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="9" y1="6" x2="20" y2="6"/><line x1="9" y1="12" x2="20" y2="12"/><line x1="9" y1="18" x2="20" y2="18"/><circle cx="4" cy="6" r="1.5" fill="currentColor" stroke="none"/><circle cx="4" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="4" cy="18" r="1.5" fill="currentColor" stroke="none"/></svg>
      </Btn>
      <Btn @click="editor.chain().focus().toggleOrderedList().run()" :active="editor.isActive('orderedList')" title="Numbered List">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><path d="M4 6h1v4" stroke-width="1.5"/><path d="M4 10h2" stroke-width="1.5"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1" stroke-width="1.5"/></svg>
      </Btn>

      <Sep />

      <!-- Text formatting -->
      <Btn @click="editor.chain().focus().toggleBold().run()" :active="editor.isActive('bold')" title="Bold">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/><path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/></svg>
      </Btn>
      <Btn @click="editor.chain().focus().toggleItalic().run()" :active="editor.isActive('italic')" title="Italic">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="4" x2="10" y2="4"/><line x1="14" y1="20" x2="5" y2="20"/><line x1="15" y1="4" x2="9" y2="20"/></svg>
      </Btn>
      <Btn @click="editor.chain().focus().toggleUnderline().run()" :active="editor.isActive('underline')" title="Underline">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3v7a6 6 0 0 0 6 6 6 6 0 0 0 6-6V3"/><line x1="4" y1="21" x2="20" y2="21"/></svg>
      </Btn>
      <Btn @click="editor.chain().focus().toggleStrike().run()" :active="editor.isActive('strike')" title="Strikethrough">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><path d="M16 6C16 6 14.5 4 12 4C9.5 4 7 5.5 7 8C7 10.5 9 11.5 12 12"/><path d="M8 18C8 18 9.5 20 12 20C14.5 20 17 18.5 17 16C17 13.5 15 12.5 12 12"/></svg>
      </Btn>

      <Sep />

      <!-- Blockquote / Code -->
      <Btn @click="editor.chain().focus().toggleBlockquote().run()" :active="editor.isActive('blockquote')" title="Blockquote">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>
      </Btn>
      <Btn @click="editor.chain().focus().toggleCode().run()" :active="editor.isActive('code')" title="Code">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
      </Btn>

      <Sep />

      <!-- Alignment -->
      <Btn @click="editor.chain().focus().setTextAlign('right').run()" :active="editor.isActive({textAlign:'right'})" title="Align Right">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="12" x2="9" y2="12"/><line x1="21" y1="18" x2="3" y2="18"/></svg>
      </Btn>
      <Btn @click="editor.chain().focus().setTextAlign('center').run()" :active="editor.isActive({textAlign:'center'})" title="Align Center">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="21" y1="6" x2="3" y2="6"/><line x1="17" y1="12" x2="7" y2="12"/><line x1="21" y1="18" x2="3" y2="18"/></svg>
      </Btn>
      <Btn @click="editor.chain().focus().setTextAlign('left').run()" :active="editor.isActive({textAlign:'left'})" title="Align Left">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="21" y1="6" x2="3" y2="6"/><line x1="15" y1="12" x2="3" y2="12"/><line x1="21" y1="18" x2="3" y2="18"/></svg>
      </Btn>

      <Sep />

      <!-- Undo / Redo -->
      <Btn @click="editor.chain().focus().undo().run()" title="Undo">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>
      </Btn>
      <Btn @click="editor.chain().focus().redo().run()" title="Redo">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/></svg>
      </Btn>

      <Sep />

      <!-- Quran: Basmala + Search -->
      <Btn @click="insertBasmala" title="Insert Basmala">
        <span style="font-family:'Amiri',serif;font-size:12px;line-height:1;">بسم</span>
      </Btn>
      <Btn @click="$emit('toggleSidebar')" title="Search Ayat">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      </Btn>

      <Sep />

      <!-- Font size -->
      <div style="display:flex;align-items:center;gap:4px;" dir="ltr">
        <button @click="decreaseFont" style="width:26px;height:26px;display:flex;align-items:center;justify-content:center;border-radius:4px;border:none;background:none;cursor:pointer;color:#6b7280;font-size:16px;" onmouseover="this.style.background='#f3f4f6'" onmouseout="this.style.background='none'">−</button>
        <span style="font-size:12px;color:#6b7280;min-width:20px;text-align:center;">{{ fontSize }}</span>
        <button @click="increaseFont" style="width:26px;height:26px;display:flex;align-items:center;justify-content:center;border-radius:4px;border:none;background:none;cursor:pointer;color:#6b7280;font-size:16px;" onmouseover="this.style.background='#f3f4f6'" onmouseout="this.style.background='none'">+</button>
      </div>

    </div>

    <!-- Tashkeel row -->
    <div style="display:flex;align-items:center;gap:2px;padding:4px 12px;border-top:1px solid #f3f4f6;background:#fafafa;overflow-x:auto;" dir="ltr">
      <span style="font-size:11px;color:#9ca3af;margin-right:8px;white-space:nowrap;font-family:'Inter',sans-serif;">Tashkeel</span>
      <button
        v-for="t in tashkeel" :key="t.name"
        @click="insert(t.char)"
        :title="t.name"
        style="width:34px;height:34px;display:flex;align-items:center;justify-content:center;border-radius:6px;border:none;background:none;cursor:pointer;font-size:18px;font-family:'Amiri',serif;color:#374151;transition:background 0.1s;"
        onmouseover="this.style.background='#f3f4f6'" onmouseout="this.style.background='none'"
      >{{ t.label }}</button>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import Btn from './ToolBtn.vue'
import Sep from './Divider.vue'

const props = defineProps({ editor: Object })
const emit  = defineEmits(['fontSizeChange', 'toggleSidebar'])
const fontSize = ref(20)

const BASMALA = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ'

const tashkeel = [
  { name: 'Fatha',        char: '\u064E', label: 'فَ' },
  { name: 'Damma',        char: '\u064F', label: 'فُ' },
  { name: 'Kasra',        char: '\u0650', label: 'فِ' },
  { name: 'Sukun',        char: '\u0652', label: 'فْ' },
  { name: 'Shadda',       char: '\u0651', label: 'فّ' },
  { name: 'Tanwin Fath',  char: '\u064B', label: 'فً' },
  { name: 'Tanwin Damm',  char: '\u064C', label: 'فٌ' },
  { name: 'Tanwin Kasr',  char: '\u064D', label: 'فٍ' },
  { name: 'Shadda+Fatha', char: '\u0651\u064E', label: 'فَّ' },
  { name: 'Shadda+Damma', char: '\u0651\u064F', label: 'فُّ' },
  { name: 'Shadda+Kasra', char: '\u0651\u0650', label: 'فِّ' },
  { name: 'Madda',        char: '\u0653', label: 'آ' },
]

function setHeading(level) {
  if (level === '0') props.editor.chain().focus().setParagraph().run()
  else props.editor.chain().focus().toggleHeading({ level: parseInt(level) }).run()
}

function insert(char) { props.editor.chain().focus().insertContent(char).run() }

function insertBasmala() {
  props.editor.chain().focus().insertContent({
    type: 'paragraph',
    attrs: { textAlign: 'center' },
    content: [{ type: 'text', text: BASMALA }]
  }).run()
}

function increaseFont() { fontSize.value = Math.min(fontSize.value + 2, 40); emit('fontSizeChange', fontSize.value) }
function decreaseFont() { fontSize.value = Math.max(fontSize.value - 2, 14); emit('fontSizeChange', fontSize.value) }
</script>

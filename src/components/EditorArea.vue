<template>
  <div style="flex:1; background:#f3f4f6; overflow-y:auto; padding: 32px 0 40px; width:100%;">
    <div ref="paperRef" style="width:794px; background:white; box-shadow: 0 4px 24px rgba(0,0,0,0.10); margin-left:auto; margin-right:auto;">
      <div class="tiptap-editor" :style="{ fontSize: fontSize + 'px' }" dir="rtl">
        <editor-content :editor="editor" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { EditorContent } from '@tiptap/vue-3'
defineProps({ editor: Object, fontSize: Number })
</script>

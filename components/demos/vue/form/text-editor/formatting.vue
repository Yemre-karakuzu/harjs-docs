<script setup lang="ts">
import { ref } from "vue";
import { TextEditor } from "@harjs/vue-ui";

const value = ref(
  '<h2>Release notes</h2><p>Select text to format it, or press <b>Ctrl/⌘ + K</b> to add a <a href="https://harjs.design">link</a>.</p><blockquote>Keep it short.</blockquote>',
);
</script>

<template>
  <TextEditor
    v-model="value"
    placeholder="Release notes"
    :height="240"
    :toolbar="[
      'undo',
      'redo',
      'divider',
      'heading1',
      'heading2',
      'heading3',
      'divider',
      'bold',
      'italic',
      'underline',
      'strikethrough',
      'divider',
      'bulletList',
      'numberList',
      'quote',
      'divider',
      'link',
    ]"
    :config="{ locale: 'en' }"
  />
</template>

<script setup lang="ts">
import { ref } from "vue";
import { Upload } from "@harjs/vue-ui";

const createFile = (name: string, type: string, size = 2048) =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1 });

const files = ref<File[]>([
  createFile("q3-brief.pdf", "application/pdf", 184_320),
  createFile(
    "brand-guidelines.docx",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    96_256,
  ),
  createFile("notes.txt", "text/plain", 420),
]);
</script>

<template>
  <Upload v-model="files" text="Upload files" multiple />
</template>

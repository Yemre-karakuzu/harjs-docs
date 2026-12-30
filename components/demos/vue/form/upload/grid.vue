<script setup lang="ts">
import { ref } from "vue";
import { Upload } from "@harjs/vue-ui";

const createFile = (name: string, type: string, size = 2048) =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1 });

const files = ref<File[]>([
  createFile("hero.png", "image/png", 48_128),
  createFile("invoice.pdf", "application/pdf", 22_016),
  createFile("logo.svg", "image/svg+xml", 1_280),
  createFile("archive.zip", "application/zip", 512_000),
]);
</script>

<template>
  <Upload v-model="files" type="grid" text="Upload files" multiple />
</template>

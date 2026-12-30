<script setup lang="ts">
import { ref } from "vue";
import { Upload } from "@harjs/vue-ui";

const createFile = (name: string, type: string, size = 2048) =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1 });

const files = ref<File[]>([
  createFile("avatar.png", "image/png", 48_128),
  createFile("huge-photo.png", "image/png", Math.ceil(1.2 * 1024 * 1024)),
]);
</script>

<template>
  <Upload
    v-model="files"
    text="Images up to 1MB"
    multiple
    :allowed-types="['image/png', 'image/jpeg', 'image/svg+xml']"
    :max-size="1"
  />
</template>

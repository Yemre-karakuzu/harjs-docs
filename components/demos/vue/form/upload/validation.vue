<script setup lang="ts">
import { ref } from "vue";
import { Upload } from "@harjs/vue-ui";

const files = ref<File[]>([]);
</script>

<template>
  <Upload
    v-model="files"
    text="Upload a document"
    multiple
    :validation="files.length === 0 ? { text: 'At least one file is required' } : undefined"
  />
</template>

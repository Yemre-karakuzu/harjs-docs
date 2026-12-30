<script setup lang="ts">
import { ref } from "vue";
import { Upload } from "@harjs/vue-ui";

const files = ref<File[]>([]);
</script>

<template>
  <Upload
    v-model="files"
    type="dropzone"
    text="Drop files here or click to browse"
    multiple
    :allowed-types="['image/png', 'image/jpeg', 'image/svg+xml', 'application/pdf']"
    :max-size="8"
  />
</template>

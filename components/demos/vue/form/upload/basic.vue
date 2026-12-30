<script setup lang="ts">
import { ref } from "vue";
import { Upload } from "@harjs/vue-ui";

const files = ref<File[]>([]);
</script>

<template>
  <Upload v-model="files" text="Upload files" multiple />
</template>

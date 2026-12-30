<script setup lang="ts">
import { ref } from "vue";
import { GridSystem, Upload } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const createFile = (name: string, type: string, size = 2048) =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1 });

const emptyFiles = ref<File[]>([]);
const files = ref<File[]>([
  createFile("locked.pdf", "application/pdf", 18_432),
  createFile("photo.png", "image/png", 32_768),
]);
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-24)" width="100%">
    <Upload v-model="emptyFiles" text="Upload files" disabled />
    <Upload v-model="files" text="Upload files" multiple disabled />
  </Flex>
</template>

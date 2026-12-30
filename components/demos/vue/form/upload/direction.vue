<script setup lang="ts">
import { ref } from "vue";
import { GridSystem, Upload } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const createFile = (name: string, type: string, size = 2048) =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1 });

const createSamples = () => [
  createFile("cover.png", "image/png", 32_768),
  createFile("spec.pdf", "application/pdf", 18_432),
];

const columnFiles = ref<File[]>(createSamples());
const rowFiles = ref<File[]>(createSamples());
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-24)" width="100%">
    <Upload v-model="columnFiles" text="Column" multiple direction="column" />
    <Upload v-model="rowFiles" text="Row" multiple direction="row" />
  </Flex>
</template>

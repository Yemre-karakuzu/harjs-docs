<script setup lang="ts">
import { ref } from "vue";
import { GridSystem, Upload } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const smFiles = ref<File[]>([]);
const mdFiles = ref<File[]>([]);
const lgFiles = ref<File[]>([]);
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Upload v-model="smFiles" text="Small" size="sm" />
    <Upload v-model="mdFiles" text="Medium" size="md" />
    <Upload v-model="lgFiles" text="Large" size="lg" />
  </Flex>
</template>

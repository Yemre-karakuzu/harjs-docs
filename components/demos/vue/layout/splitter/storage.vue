<script setup lang="ts">
import { onMounted, ref } from "vue";
import { Splitter } from "@harjs/vue-ui";
import type { SplitterSize } from "@harjs/vue-ui/types";

const STORAGE_KEY = "docs-vue-splitter-sizes";

const sizes = ref<SplitterSize[]>([30, 70]);

const handleResizeEnd = (next: SplitterSize[]) => localStorage.setItem(STORAGE_KEY, JSON.stringify(next));

onMounted(() => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) sizes.value = JSON.parse(stored);
});
const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";
</script>

<template>
  <Splitter v-model:sizes="sizes" style="height: 240px" :config="{ locale: 'en' }" @resize-end="handleResizeEnd">
    <Splitter.Panel><div :style="PANE">Resize, then reload the page</div></Splitter.Panel>
    <Splitter.Panel><div :style="PANE">B</div></Splitter.Panel>
  </Splitter>
</template>

<script setup lang="ts">
import { TreeView } from "@harjs/vue-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const LAYOUTS = [
  { title: "guide: false", guide: false },
  { title: "indent: false", indent: false },
];

const chapters: Item[] = [
  {
    id: "1",
    title: "1. Getting ready",
    subitems: [
      { id: "1.1", title: "1.1 Tools" },
      { id: "1.2", title: "1.2 Ingredients", subitems: [{ id: "1.2.1", title: "1.2.1 Choosing flour" }] },
    ],
  },
  { id: "2", title: "2. Baking bread", subitems: [{ id: "2.1", title: "2.1 Kneading" }] },
];
</script>

<template>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 32px; width: 100%">
    <TreeView
      v-for="layout in LAYOUTS"
      :key="layout.title"
      :data="chapters"
      :item-key="(item) => item.id"
      default-expanded
      :config="{ ...layout, animation: false, locale: 'en' }"
    >
      <template #item="{ item }">{{ item.title }}</template>
    </TreeView>
  </div>
</template>

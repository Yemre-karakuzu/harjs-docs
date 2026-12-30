<script setup lang="ts">
import { TreeView } from "@harjs/vue-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const COLORS = ["primary", "gray", "red", "green", "blue", "purple"] as const;

const seasons: Item[] = [
  { id: "spring", title: "Spring", subitems: [{ id: "april", title: "April" }] },
  { id: "summer", title: "Summer", subitems: [{ id: "july", title: "July" }] },
  { id: "all-year", title: "All year" },
];
</script>

<template>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 32px; width: 100%">
    <TreeView
      v-for="color in COLORS"
      :key="color"
      :color="color"
      size="sm"
      :data="seasons"
      :item-key="(item) => item.id"
      default-value="summer"
      :config="{ title: color, locale: 'en' }"
    >
      <template #item="{ item }">{{ item.title }}</template>
    </TreeView>
  </div>
</template>

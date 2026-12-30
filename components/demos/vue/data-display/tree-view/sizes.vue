<script setup lang="ts">
import { TreeView } from "@harjs/vue-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const SIZES = ["xs", "sm", "md", "lg"] as const;

const menu: Item[] = [
  {
    id: "hot",
    title: "Hot drinks",
    subitems: [
      { id: "espresso", title: "Espresso" },
      { id: "tea", title: "Black tea" },
    ],
  },
  { id: "cold", title: "Cold drinks", subitems: [{ id: "lemonade", title: "Lemonade" }] },
  { id: "desserts", title: "Desserts" },
];
</script>

<template>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 32px; width: 100%">
    <TreeView
      v-for="size in SIZES"
      :key="size"
      :size="size"
      :data="menu"
      :item-key="(item) => item.id"
      :default-expanded="['hot']"
      :config="{ title: size, locale: 'en' }"
    >
      <template #item="{ item }">{{ item.title }}</template>
    </TreeView>
  </div>
</template>

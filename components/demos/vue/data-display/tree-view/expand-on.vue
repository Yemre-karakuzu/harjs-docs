<script setup lang="ts">
import { ref } from "vue";
import { TreeView } from "@harjs/vue-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const categories: Item[] = [
  {
    id: "electronics",
    title: "Electronics",
    subitems: [
      { id: "phones", title: "Phones" },
      { id: "laptops", title: "Laptops" },
    ],
  },
  {
    id: "home",
    title: "Home & living",
    subitems: [
      { id: "kitchen", title: "Kitchen" },
      { id: "lighting", title: "Lighting" },
    ],
  },
];

const category = ref("Electronics");

const handleChange = (_key: string | number, item: Item) => {
  category.value = item.title;
};
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px; width: 100%">
    <TreeView
      @change="handleChange"
      :data="categories"
      :item-key="(item) => item.id"
      default-value="electronics"
      :config="{ title: 'Categories', expandOn: 'icon', locale: 'en' }"
    >
      <template #item="{ item }">{{ item.title }}</template>
    </TreeView>
    <div>Showing products in {{ category }}</div>
  </div>
</template>

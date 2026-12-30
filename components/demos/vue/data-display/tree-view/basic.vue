<script setup lang="ts">
import { TreeView } from "@harjs/vue-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const departments: Item[] = [
  {
    id: "engineering",
    title: "Engineering",
    subitems: [
      { id: "frontend", title: "Frontend" },
      { id: "backend", title: "Backend" },
      {
        id: "platform",
        title: "Platform",
        subitems: [
          { id: "security", title: "Security" },
          { id: "infrastructure", title: "Infrastructure" },
        ],
      },
    ],
  },
  {
    id: "design",
    title: "Design",
    subitems: [
      { id: "product-design", title: "Product design" },
      { id: "research", title: "Research" },
    ],
  },
  { id: "finance", title: "Finance" },
  { id: "people", title: "People" },
];
</script>

<template>
  <TreeView
    :data="departments"
    :item-key="(item) => item.id"
    :default-expanded="['engineering']"
    default-value="frontend"
    :config="{ title: 'Departments', locale: 'en' }"
  >
    <template #item="{ item }">{{ item.title }}</template>
  </TreeView>
</template>

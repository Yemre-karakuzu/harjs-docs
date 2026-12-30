<script setup lang="ts">
import { ref } from "vue";
import { Button, TreeView } from "@harjs/vue-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const regions: Item[] = [
  {
    id: "istanbul",
    title: "İstanbul",
    subitems: [
      { id: "kadikoy", title: "Kadıköy" },
      { id: "besiktas", title: "Beşiktaş" },
    ],
  },
  {
    id: "ankara",
    title: "Ankara",
    subitems: [
      { id: "cankaya", title: "Çankaya" },
      { id: "kecioren", title: "Keçiören" },
    ],
  },
];

const expanded = ref<(string | number)[]>([]);
const value = ref<string | number | null>(null);

const handleShow = () => {
  expanded.value = ["ankara"];
  value.value = "cankaya";
};
</script>

<template>
  <div style="display: flex; flex-direction: column; align-items: flex-start; gap: 16px; width: 100%">
    <Button variant="outlined" color="gray" size="sm" @click="handleShow">Go to Çankaya</Button>
    <TreeView
      v-model="value"
      v-model:expanded="expanded"
      :data="regions"
      :item-key="(item) => item.id"
      :config="{ locale: 'en' }"
    >
      <template #item="{ item }">{{ item.title }}</template>
    </TreeView>
    <div>Selected: {{ value ?? "none" }}</div>
  </div>
</template>

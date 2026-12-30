<script setup lang="ts">
import { TreeView } from "@harjs/vue-ui";

type Place = { id: string; title: string; capital?: string; subitems?: Place[] };

const continents: Place[] = [
  {
    id: "europe",
    title: "Europe",
    subitems: [
      { id: "fr", title: "France", capital: "Paris" },
      { id: "it", title: "Italy", capital: "Rome" },
      { id: "pt", title: "Portugal", capital: "Lisbon" },
    ],
  },
  {
    id: "asia",
    title: "Asia",
    subitems: [
      { id: "jp", title: "Japan", capital: "Tokyo" },
      { id: "kr", title: "South Korea", capital: "Seoul" },
    ],
  },
  { id: "africa", title: "Africa", subitems: [{ id: "ke", title: "Kenya", capital: "Nairobi" }] },
];
</script>

<template>
  <TreeView
    :data="continents"
    :item-key="(item) => item.id"
    :search-text="(item) => `${item.title} ${item.capital ?? ''}`"
    :config="{ search: true, texts: { search: 'Country or capital…' }, locale: 'en' }"
  >
    <template #item="{ item }">
      {{ item.title }}
      <span v-if="item.capital" style="color: var(--color-text-secondary)">{{ item.capital }}</span>
    </template>
  </TreeView>
</template>

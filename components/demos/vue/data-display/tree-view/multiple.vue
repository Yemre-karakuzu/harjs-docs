<script setup lang="ts">
import { ref } from "vue";
import { Avatar, TreeView } from "@harjs/vue-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const teams: Item[] = [
  {
    id: "mobile",
    title: "Mobile team",
    subitems: [
      { id: "elif", title: "Elif Demir" },
      { id: "mert", title: "Mert Arslan" },
      { id: "deniz", title: "Deniz Kaya" },
    ],
  },
  {
    id: "support",
    title: "Support team",
    subitems: [
      { id: "ada", title: "Ada Yıldız" },
      { id: "can", title: "Can Aydın" },
    ],
  },
];

const value = ref<(string | number)[]>(["elif", "deniz"]);
</script>

<template>
  <TreeView
    v-model="value"
    multiple
    size="lg"
    :data="teams"
    :item-key="(item) => item.id"
    default-expanded
    :config="{ title: `Invite to meeting (${value.length})`, locale: 'en' }"
  >
    <template #item="{ item, group }">
      <Avatar v-if="!group" size="sm" :name="item.title" aria-hidden="true" />
      {{ item.title }}
    </template>
  </TreeView>
</template>

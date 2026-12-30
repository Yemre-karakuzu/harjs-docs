<script setup lang="ts">
import { Chip, TreeView } from "@harjs/vue-ui";

type Room = { id: string; title: string; full?: boolean; subitems?: Room[] };

const rooms: Room[] = [
  {
    id: "floor-1",
    title: "Floor 1",
    subitems: [
      { id: "101", title: "Room 101" },
      { id: "102", title: "Room 102", full: true },
      { id: "103", title: "Room 103" },
    ],
  },
  {
    id: "floor-2",
    title: "Floor 2",
    full: true,
    subitems: [
      { id: "201", title: "Room 201" },
      { id: "202", title: "Room 202" },
    ],
  },
];
</script>

<template>
  <TreeView
    :data="rooms"
    :item-key="(item) => item.id"
    :item-disabled="(item) => Boolean(item.full)"
    default-expanded
    :config="{ title: 'Meeting rooms', locale: 'en' }"
  >
    <template #item="{ item }">
      {{ item.title }}
      <Chip v-if="item.full" size="xs" color="red" text="Fully booked" />
    </template>
  </TreeView>
</template>

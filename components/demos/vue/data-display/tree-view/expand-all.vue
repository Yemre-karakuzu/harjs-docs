<script setup lang="ts">
import { TreeView } from "@harjs/vue-ui";

type Lesson = { id: string; title: string; minutes?: number; subitems?: Lesson[] };

const course: Lesson[] = [
  {
    id: "week-1",
    title: "Week 1: Basics",
    subitems: [
      { id: "camera", title: "Know your camera", minutes: 12 },
      { id: "light", title: "Working with light", minutes: 18 },
    ],
  },
  {
    id: "week-2",
    title: "Week 2: Composition",
    subitems: [
      { id: "thirds", title: "Rule of thirds", minutes: 9 },
      { id: "portrait", title: "Portraits", minutes: 21 },
    ],
  },
  { id: "week-3", title: "Week 3: Editing", subitems: [{ id: "color", title: "Color correction", minutes: 25 }] },
];
</script>

<template>
  <TreeView
    :data="course"
    :item-key="(item) => item.id"
    :config="{
      title: 'Photography course',
      expandAll: { variant: 'outlined', color: 'gray' },
      texts: { expandAll: 'Show all lessons', collapseAll: 'Hide lessons' },
      locale: 'en',
    }"
  >
    <template #item="{ item }">
      <span style="flex: 1">{{ item.title }}</span>
      <span v-if="item.minutes" style="color: var(--color-text-secondary)">{{ item.minutes }} min</span>
    </template>
  </TreeView>
</template>

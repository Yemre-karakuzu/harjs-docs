<script setup lang="ts">
import { ref } from "vue";
import { Gantt } from "@harjs/vue-ui";
import type { GanttTask } from "@harjs/vue-ui/types";

const tasks = ref<GanttTask[]>([
  { id: 1, name: "Design", start: "2026-09-28", end: "2026-09-30", status: "completed", progress: 100 },
  { id: 2, name: "Prototype", start: "2026-10-01", end: "2026-10-04", status: "in-progress", progress: 45 },
  { id: 3, name: "Validation", start: "2026-10-05", end: "2026-10-08", status: "planned", progress: 0 },
]);
</script>

<template>
  <Gantt
    title="Project timeline"
    description="Basic schedule view"
    v-model:data="tasks"
    default-zoom="day"
    :config="{ locale: 'en' }"
  />
</template>

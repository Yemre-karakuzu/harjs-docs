<script setup lang="ts">
import { ref } from "vue";
import { SegmentedControl, Timeline } from "@harjs/vue-ui";

const SIDES = [
  { value: "end", label: "End" },
  { value: "start", label: "Start" },
];

const side = ref("start");
</script>

<template>
  <div style="display: grid; gap: 24px; width: 100%">
    <SegmentedControl v-model="side" aria-label="Content side" :options="SIDES" style="max-width: 240px" />
    <Timeline :config="{ side: side === 'start' ? 'start' : 'end' }">
      <Timeline.Item opposite="09:00" title="Doors open" description="Coffee in the lobby" />
      <Timeline.Item opposite="10:00" title="Opening talk" description="Main stage" />
      <Timeline.Item opposite="12:30" title="Lunch" description="Second floor" />
    </Timeline>
  </div>
</template>

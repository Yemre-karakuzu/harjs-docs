<script setup lang="ts">
import { computed, ref } from "vue";
import { Button, Timeline } from "@harjs/vue-ui";

const LOGS = [
  "Build finished",
  "Tests passed",
  "Image pushed",
  "Deploy started",
  "Health check passed",
  "Deploy finished",
];
const STEP = 2;

const count = ref(STEP);
const hasMore = computed(() => count.value < LOGS.length);
</script>

<template>
  <div style="width: 100%">
    <Timeline size="sm" :config="{ connector: { last: hasMore } }">
      <Timeline.Item v-for="log in LOGS.slice(0, count)" :key="log" :title="log" />
    </Timeline>
    <Button v-if="hasMore" size="sm" variant="outlined" color="gray" @click="count += STEP">Show more</Button>
  </div>
</template>

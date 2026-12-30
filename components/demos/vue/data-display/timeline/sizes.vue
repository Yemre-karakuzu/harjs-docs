<script setup lang="ts">
import { Icon, Timeline } from "@harjs/vue-ui";

const SIZES = ["sm", "md", "lg", "xl"] as const;
</script>

<template>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 32px; width: 100%">
    <Timeline v-for="size in SIZES" :key="size" :size="size">
      <Timeline.Item :title="`Created (${size})`" description="Sage opened the project">
        <template #indicator><Icon icon="Add" /></template>
      </Timeline.Item>
      <Timeline.Item title="Completed" description="Sage closed the project">
        <template #indicator><Icon icon="Check" /></template>
      </Timeline.Item>
    </Timeline>
  </div>
</template>

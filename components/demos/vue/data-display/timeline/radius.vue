<script setup lang="ts">
import { Icon, Timeline } from "@harjs/vue-ui";
</script>

<template>
  <Timeline size="lg" variant="surface" :border="{ radius: '8' }">
    <Timeline.Item title="Draft written" description="Monday">
      <template #indicator><Icon icon="Document" /></template>
    </Timeline.Item>
    <Timeline.Item title="In review" description="Wednesday">
      <template #indicator><Icon icon="Eye" /></template>
    </Timeline.Item>
  </Timeline>
</template>

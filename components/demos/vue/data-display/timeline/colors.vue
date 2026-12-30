<script setup lang="ts">
import { Icon, Timeline } from "@harjs/vue-ui";
</script>

<template>
  <Timeline color="gray" variant="surface">
    <Timeline.Item color="green" title="Tests passed" description="09:12">
      <template #indicator><Icon icon="Check" /></template>
    </Timeline.Item>
    <Timeline.Item color="red" title="Deploy failed" description="09:20">
      <template #indicator><Icon icon="X" /></template>
    </Timeline.Item>
    <Timeline.Item color="blue" title="Deploy restarted" description="09:41">
      <template #indicator><Icon icon="Upload" /></template>
    </Timeline.Item>
    <Timeline.Item title="Waiting for approval" description="Uses the Timeline color">
      <template #indicator><Icon icon="Clock" /></template>
    </Timeline.Item>
  </Timeline>
</template>

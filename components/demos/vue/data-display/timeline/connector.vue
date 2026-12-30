<script setup lang="ts">
import { Icon, Timeline } from "@harjs/vue-ui";
</script>

<template>
  <Timeline :config="{ connector: { type: 'dashed' } }">
    <Timeline.Item
      title="Contract signed"
      description="This item sets its own solid line"
      :config="{ connector: { type: 'solid' } }"
    >
      <template #indicator><Icon icon="Check" /></template>
    </Timeline.Item>
    <Timeline.Item title="Kick-off" description="Planned for Monday">
      <template #indicator><Icon icon="Clock" /></template>
    </Timeline.Item>
    <Timeline.Item color="gray" title="First delivery" description="Date to be decided" />
  </Timeline>
</template>

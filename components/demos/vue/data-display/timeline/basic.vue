<script setup lang="ts">
import { Icon, Timeline } from "@harjs/vue-ui";
</script>

<template>
  <Timeline>
    <Timeline.Item title="Order confirmed" description="13 May 2026">
      <template #indicator><Icon icon="Check" /></template>
    </Timeline.Item>
    <Timeline.Item title="Product shipped" description="15 May 2026">
      <template #indicator><Icon icon="Upload" /></template>
      We shipped your product via FedEx. It should arrive within 3–5 business days.
    </Timeline.Item>
    <Timeline.Item title="Order delivered" description="20 May 2026, 10:30">
      <template #indicator><Icon icon="Inbox-Fill" /></template>
    </Timeline.Item>
  </Timeline>
</template>

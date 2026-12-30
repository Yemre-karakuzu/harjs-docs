<script setup lang="ts">
import { Icon, Timeline } from "@harjs/vue-ui";
</script>

<template>
  <Timeline variant="outlined" :config="{ side: 'alternate' }">
    <Timeline.Item opposite="13 May" title="Placed order" description="Paid by card">
      <template #indicator><Icon icon="CreditCard" /></template>
    </Timeline.Item>
    <Timeline.Item opposite="14 May" title="Prepared order" description="Packed at the warehouse">
      <template #indicator><Icon icon="Clock" /></template>
    </Timeline.Item>
    <Timeline.Item opposite="16 May" title="Order delivered" description="Left at the front desk">
      <template #indicator><Icon icon="Check" /></template>
    </Timeline.Item>
  </Timeline>
</template>

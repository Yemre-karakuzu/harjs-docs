<script setup lang="ts">
import { Icon, Timeline } from "@harjs/vue-ui";

const VARIANTS = ["filled", "surface", "outlined", "borderless"] as const;
</script>

<template>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 32px; width: 100%">
    <Timeline v-for="variant in VARIANTS" :key="variant" :variant="variant">
      <Timeline.Item :title="variant" description="With an icon">
        <template #indicator><Icon icon="Add" /></template>
      </Timeline.Item>
      <Timeline.Item :indicator="2" :title="variant" description="With a number" />
      <Timeline.Item :title="variant" description="With the default dot" />
    </Timeline>
  </div>
</template>

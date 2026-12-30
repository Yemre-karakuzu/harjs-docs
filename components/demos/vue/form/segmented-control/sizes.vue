<script setup lang="ts">
import { GridSystem, SegmentedControl } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const OPTIONS = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year", disabled: true },
];
</script>

<template>
  <div style="width: 100%; max-width: 456px">
    <Flex flex-direction="column" align-items="stretch" gap="var(--space-16)" width="100%">
      <SegmentedControl aria-label="Period, small" size="sm" :options="OPTIONS" />
      <SegmentedControl aria-label="Period, medium" :options="OPTIONS" />
    </Flex>
  </div>
</template>

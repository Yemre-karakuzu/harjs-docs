<script setup lang="ts">
import { Badge, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const host = {
  display: "block",
  width: "40px",
  height: "40px",
  borderRadius: "var(--radius-8)",
  background: "light-dark(var(--gray-200), var(--gray-800))",
};
</script>

<template>
  <Flex flex-wrap="wrap" align-items="flex-end" gap="var(--space-24)">
    <a href="#badge-clickable">
      <Badge :count="5"><span :style="host" /></Badge>
    </a>
    <a href="#badge-clickable">
      <Badge :count="0" :config="{ showZero: true }"><span :style="host" /></Badge>
    </a>
  </Flex>
</template>

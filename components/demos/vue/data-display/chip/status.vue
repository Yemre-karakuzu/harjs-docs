<script setup lang="ts">
import { Chip, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const items = [
  { text: "Active", color: "green" as const },
  { text: "In review", color: "blue" as const },
  { text: "Blocked", color: "red" as const },
  { text: "Draft", color: "gray" as const },
];
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
    <Chip
      v-for="item in items"
      :key="item.text"
      :text="item.text"
      :color="item.color"
      variant="surface"
      :border="{ radius: 'full' }"
    />
  </Flex>
</template>

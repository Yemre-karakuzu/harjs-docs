<script setup lang="ts">
import { Checkbox, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const sizes = ["xs", "sm", "md"] as const;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
    <Checkbox v-for="size in sizes" :key="size" :label="size" :size="size" default-value />
  </Flex>
</template>

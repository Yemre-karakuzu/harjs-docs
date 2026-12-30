<script setup lang="ts">
import { Chip, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
    <Chip v-for="size in sizes" :key="size" :text="size" color="blue" :size="size" />
  </Flex>
</template>

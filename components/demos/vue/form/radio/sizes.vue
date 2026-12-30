<script setup lang="ts">
import { GridSystem, Radio } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const sizes = ["xs", "sm", "md"] as const;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
    <Radio v-for="size in sizes" :key="size" :label="size" :size="size" :default-value="true" />
  </Flex>
</template>

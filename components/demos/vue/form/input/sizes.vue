<script setup lang="ts">
import { GridSystem, Input } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Input v-for="size in sizes" :key="size" :size="size" :placeholder="size" />
  </Flex>
</template>

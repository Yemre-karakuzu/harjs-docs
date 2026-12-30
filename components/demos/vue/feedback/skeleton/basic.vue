<script setup lang="ts">
import { GridSystem, Skeleton } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex align-items="center" gap="var(--space-24)">
    <Skeleton shape="line" />
    <Skeleton shape="circle" />
    <Skeleton shape="block" />
  </Flex>
</template>

<script setup lang="ts">
import { GridSystem, Progress } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-20)">
    <Progress type="circle" :value="0" is-visible-value />
    <Progress type="circle" :value="36" is-visible-value />
    <Progress type="circle" :value="72" is-visible-value />
    <Progress type="circle" :value="100" is-visible-value />
  </Flex>
</template>

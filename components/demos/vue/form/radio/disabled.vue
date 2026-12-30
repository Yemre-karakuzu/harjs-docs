<script setup lang="ts">
import { GridSystem, Radio } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
    <Radio label="Unchecked" disabled />
    <Radio label="Checked" :default-value="true" disabled />
  </Flex>
</template>

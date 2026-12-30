<script setup lang="ts">
import { Checkbox, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
    <Checkbox label="Unchecked" disabled />
    <Checkbox label="Checked" default-value disabled />
  </Flex>
</template>

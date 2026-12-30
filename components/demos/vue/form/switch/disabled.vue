<script setup lang="ts">
import { GridSystem, Switch } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
    <Switch label="Off" disabled />
    <Switch label="On" default-checked disabled />
  </Flex>
</template>

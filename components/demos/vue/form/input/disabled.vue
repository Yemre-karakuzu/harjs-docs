<script setup lang="ts">
import { GridSystem, Input } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Input placeholder="Disabled" disabled />
    <Input placeholder="Disabled value" model-value="Read only value" disabled />
  </Flex>
</template>

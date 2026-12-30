<script setup lang="ts">
import { Checkbox, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="min(100%, 420px)">
    <Checkbox.Card
      title="Vertical"
      description="Title and description stack in a column."
      orientation="vertical"
      default-value
    />
    <Checkbox.Card title="Horizontal" description="Title and description sit in a row." orientation="horizontal" />
  </Flex>
</template>

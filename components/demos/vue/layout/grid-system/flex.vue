<script setup lang="ts">
import { GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-20)" width="100%">
    <Flex gap="var(--space-12)" width="100%">
      <span class="docs-grid-cell">One</span>
      <span class="docs-grid-cell">Two</span>
      <span class="docs-grid-cell">Three</span>
    </Flex>
    <Flex justify-content="space-between" align-items="center" gap="var(--space-12)" width="100%">
      <span class="docs-grid-cell is-fit">Start</span>
      <span class="docs-grid-cell is-fit">Between</span>
      <span class="docs-grid-cell is-fit">End</span>
    </Flex>
    <Flex flex-wrap="wrap" gap="var(--space-12)" width="100%">
      <span class="docs-grid-cell is-fit">Wrap</span>
      <span class="docs-grid-cell is-fit">Gap 12</span>
      <span class="docs-grid-cell is-fit">One</span>
      <span class="docs-grid-cell is-fit">Two</span>
      <span class="docs-grid-cell is-fit">Three</span>
      <span class="docs-grid-cell is-fit">Four</span>
    </Flex>
  </Flex>
</template>

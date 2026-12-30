<script setup lang="ts">
import { Badge, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const host = {
  display: "block",
  width: "40px",
  height: "40px",
  borderRadius: "var(--radius-8)",
  background: "light-dark(var(--gray-200), var(--gray-800))",
};
</script>

<template>
  <Flex flex-wrap="wrap" align-items="flex-end" gap="var(--space-24)">
    <figure class="ds-demo-item">
      <div class="ds-demo-item-body">
        <Badge :count="5" size="sm"><span :style="host" /></Badge>
      </div>
      <figcaption>sm</figcaption>
    </figure>
    <figure class="ds-demo-item">
      <div class="ds-demo-item-body">
        <Badge :count="5" size="md"><span :style="host" /></Badge>
      </div>
      <figcaption>md</figcaption>
    </figure>
    <figure class="ds-demo-item">
      <div class="ds-demo-item-body">
        <Badge :count="5" size="lg"><span :style="host" /></Badge>
      </div>
      <figcaption>lg</figcaption>
    </figure>
  </Flex>
</template>

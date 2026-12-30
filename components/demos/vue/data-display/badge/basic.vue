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
        <Badge :count="5"><span :style="host" /></Badge>
      </div>
      <figcaption>Count</figcaption>
    </figure>
    <figure class="ds-demo-item">
      <div class="ds-demo-item-body">
        <Badge :count="0"><span :style="host" /></Badge>
      </div>
      <figcaption>Zero hidden</figcaption>
    </figure>
    <figure class="ds-demo-item">
      <div class="ds-demo-item-body">
        <Badge :count="0" :config="{ showZero: true }"><span :style="host" /></Badge>
      </div>
      <figcaption>showZero</figcaption>
    </figure>
    <figure class="ds-demo-item">
      <div class="ds-demo-item-body">
        <Badge :count="99"><span :style="host" /></Badge>
      </div>
      <figcaption>99</figcaption>
    </figure>
    <figure class="ds-demo-item">
      <div class="ds-demo-item-body">
        <Badge :count="100"><span :style="host" /></Badge>
      </div>
      <figcaption>Over 99</figcaption>
    </figure>
  </Flex>
</template>

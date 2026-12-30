<script setup lang="ts">
import { h } from "vue";
import { GridSystem, Icon, Menu } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const data = [
  { key: "dashboard", render: "Dashboard", icon: h(Icon, { icon: "Front", size: 16, fill: "currentColor" }) },
  { key: "products", render: "Products", icon: h(Icon, { icon: "Document", size: 16, fill: "currentColor" }) },
  { key: "settings", render: "Settings", icon: h(Icon, { icon: "Filter", size: 16, fill: "currentColor" }) },
];

const FRAME =
  "width: 16.5rem; max-width: 100%; padding: var(--space-8); border: var(--stroke-1) solid var(--color-border-subtle); border-radius: var(--radius-8); background-color: var(--color-background-default)";
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)">
    <div :style="FRAME"><Menu :data="data" variant="vertical" /></div>
    <div :style="[FRAME, { width: '100%' }]"><Menu :data="data" variant="horizontal" /></div>
  </Flex>
</template>

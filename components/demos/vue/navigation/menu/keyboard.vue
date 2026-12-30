<script setup lang="ts">
import { GridSystem, Menu, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const data = [
  { key: "one", render: "Overview" },
  {
    key: "catalog",
    type: "group" as const,
    render: "Catalog",
    submenu: [
      { key: "items", render: "Items" },
      { key: "collections", render: "Collections" },
    ],
  },
  { key: "three", render: "Reports" },
];

const FRAME =
  "width: 16.5rem; max-width: 100%; padding: var(--space-8); border: var(--stroke-1) solid var(--color-border-subtle); border-radius: var(--radius-8); background-color: var(--color-background-default)";
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)">
    <div :style="FRAME"><Menu :data="data" /></div>
    <Paragraph size="sm" color="gray-600">
      Tab moves into the list. Arrow Up/Down move between visible items. Arrow Right opens a group, Arrow Left closes
      it. Escape closes the open submenu and returns focus to the parent.
    </Paragraph>
  </Flex>
</template>

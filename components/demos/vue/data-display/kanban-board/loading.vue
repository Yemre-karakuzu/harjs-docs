<script setup lang="ts">
import { GridSystem, KanbanBoard } from "@harjs/vue-ui";
import type { KanbanBoardColumnProps } from "@harjs/vue-ui/types";

const { Flex } = GridSystem;

const columns: KanbanBoardColumnProps<{ id: string }, { status: string }>[] = [
  {
    key: "todo",
    title: "To do",
    description: "Ready to pick up",
    titleColor: "#3b82f6",
    items: [],
    columnProperties: { status: "todo" },
  },
  {
    key: "doing",
    title: "In progress",
    description: "Actively moving",
    titleColor: "#f59e0b",
    items: [],
    columnProperties: { status: "doing" },
  },
  {
    key: "done",
    title: "Done",
    description: "Shipped this week",
    titleColor: "#22c55e",
    items: [],
    columnProperties: { status: "done" },
  },
];
</script>

<template>
  <Flex flex-direction="column" width="100%" height="22rem">
    <KanbanBoard :track-by="(item) => item.id" :columns="columns" loading :config="{ locale: 'en' }" />
  </Flex>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { DnD, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const steps = [
  { id: "collect", title: "Collect requirements", hint: "Intake and scope" },
  { id: "draft", title: "Draft the API", hint: "Contracts and types" },
  { id: "review", title: "Review the design", hint: "Copy and layout" },
];

const queues = ref([
  { color: "blue" as const, items: [...steps] },
  { color: "teal" as const, items: [...steps] },
  { color: "orange" as const, items: [...steps] },
]);
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-20)" width="100%">
    <DnD
      v-for="queue in queues"
      :key="queue.color"
      v-model:data="queue.items"
      :item-key="(item) => item.id"
      :config="{ color: queue.color }"
    >
      <template #item="{ item }">
        <span style="display: flex; flex-direction: column; gap: 2px; min-width: 0; padding: 0.4rem 0.1rem">
          <span style="font-size: 0.875rem; font-weight: 600; color: var(--color-text-primary)">{{ item.title }}</span>
          <span style="font-size: 0.75rem; color: var(--color-text-secondary)">{{ item.hint }}</span>
        </span>
      </template>
    </DnD>
  </Flex>
</template>

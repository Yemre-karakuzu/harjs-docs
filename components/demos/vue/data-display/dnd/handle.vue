<script setup lang="ts">
import { ref } from "vue";
import { DnD } from "@harjs/vue-ui";

const items = ref([
  { id: "collect", title: "Collect requirements", hint: "Intake and scope" },
  { id: "draft", title: "Draft the API", hint: "Contracts and types" },
  { id: "review", title: "Review the design", hint: "Copy and layout" },
  { id: "ship", title: "Ship the release", hint: "Notes and rollout" },
]);
</script>

<template>
  <DnD v-model:data="items" :item-key="(item) => item.id" :config="{ handle: false }">
    <template #item="{ item }">
      <span style="display: flex; flex-direction: column; gap: 2px; min-width: 0; padding: 0.4rem 0.1rem">
        <span style="font-size: 0.875rem; font-weight: 600; color: var(--color-text-primary)">{{ item.title }}</span>
        <span style="font-size: 0.75rem; color: var(--color-text-secondary)">{{ item.hint }}</span>
      </span>
    </template>
  </DnD>
</template>

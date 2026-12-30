<script setup lang="ts">
import { TransferList } from "@harjs/vue-ui";

type Unit = { id: string; title: string; note?: string; subitems?: Unit[] };

const permissions: Unit[] = [
  { id: "read", title: "Read", note: "View records" },
  { id: "write", title: "Write", note: "Create and edit records" },
  { id: "export", title: "Export", note: "Download reports" },
  { id: "delete", title: "Delete", note: "Remove records" },
  { id: "owner", title: "Owner", note: "Reserved for administrators" },
];
</script>

<template>
  <TransferList
    :data="permissions"
    :item-key="(item) => item.id"
    :default-value="['read']"
    :config="{
      search: { target: false },
      selectAll: false,
      checkbox: false,
      locale: 'en',
    }"
  >
    <template #item="{ item }">{{ item.title }}</template>
  </TransferList>
</template>

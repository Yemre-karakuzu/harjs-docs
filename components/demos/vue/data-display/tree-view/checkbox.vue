<script setup lang="ts">
import { ref } from "vue";
import { Chip, TreeView } from "@harjs/vue-ui";

type Permission = { id: string; title: string; required?: boolean; subitems?: Permission[] };

const permissions: Permission[] = [
  {
    id: "orders",
    title: "Orders",
    subitems: [
      { id: "orders.view", title: "View orders", required: true },
      { id: "orders.edit", title: "Edit orders" },
      { id: "orders.refund", title: "Refund payments" },
    ],
  },
  {
    id: "reports",
    title: "Reports",
    subitems: [
      { id: "reports.view", title: "View reports" },
      { id: "reports.export", title: "Export reports" },
    ],
  },
  { id: "users", title: "Manage users" },
];

const value = ref<(string | number)[]>(["orders.view", "reports.view"]);
</script>

<template>
  <TreeView
    v-model="value"
    multiple
    :data="permissions"
    :item-key="(item) => item.id"
    :item-disabled="(item) => Boolean(item.required)"
    default-expanded
    :config="{ checkbox: true, search: true, expandAll: true, title: 'Role permissions', locale: 'en' }"
  >
    <template #item="{ item, group, selectedCount, totalCount }">
      <span style="flex: 1">{{ item.title }}</span>
      <Chip v-if="item.required" size="xs" color="gray" text="Required" />
      <Chip v-if="group" size="xs" color="gray" :text="`${selectedCount}/${totalCount}`" />
    </template>
  </TreeView>
</template>

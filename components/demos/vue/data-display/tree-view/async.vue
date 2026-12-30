<script setup lang="ts">
import { TreeView } from "@harjs/vue-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const customers: Item[] = [
  { id: "acme", title: "Acme Ltd." },
  { id: "globex", title: "Globex" },
  { id: "initech", title: "Initech (fails the first time)" },
];

let failed = false;

const loadOrders = async (customer: Item): Promise<Item[]> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (customer.id === "initech" && !failed) {
    failed = true;
    throw new Error("Network error");
  }

  return [1, 2, 3].map((order) => ({ id: `${customer.id}-${order}`, title: `Order #${order}` }));
};
</script>

<template>
  <TreeView
    :data="customers"
    :item-key="(item) => item.id"
    :item-lazy="(item) => !item.title.startsWith('Order')"
    :load-items="loadOrders"
    :config="{ title: 'Customers', texts: { loadError: 'Orders could not be loaded.' }, locale: 'en' }"
  >
    <template #item="{ item }">{{ item.title }}</template>
  </TreeView>
</template>

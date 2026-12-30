<script setup lang="ts">
import { TransferList } from "@harjs/vue-ui";

type Unit = { id: string; title: string; note?: string; subitems?: Unit[] };

const city = (id: string, title: string, count: number, unit: string): Unit => ({
  id,
  title,
  subitems: Array.from({ length: count }, (_, index) => ({
    id: `${id}-${index + 1}`,
    title: `${title} ${unit} ${index + 1}`,
  })),
});

const branches: Unit[] = [
  city("ankara", "Ankara", 26, "Branch"),
  city("diyarbakir", "Diyarbakır", 6, "Branch"),
  city("izmir", "İzmir", 3, "Branch"),
  city("istanbul", "İstanbul", 21, "Branch"),
  city("erzurum", "Erzurum", 8, "Branch"),
];
</script>

<template>
  <TransferList
    :data="branches"
    :item-key="(item) => item.id"
    :config="{
      action: {
        moveRight: { variant: 'filled', color: 'primary', label: 'Add checked branches' },
        moveAllRight: false,
        moveAllLeft: false,
      },
      locale: 'en',
    }"
  >
    <template #item="{ item }">{{ item.title }}</template>
  </TransferList>
</template>

<script setup lang="ts">
import { h } from "vue";
import { Icon, TransferList } from "@harjs/vue-ui";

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

const icons = {
  moveRight: h(Icon, { icon: "ArrowRight" }),
  moveAllRight: h(Icon, { icon: "ChevronBarRight" }),
  moveLeft: h(Icon, { icon: "ArrowLeft" }),
  moveAllLeft: h(Icon, { icon: "ChevronBarLeft" }),
  expand: h(Icon, { icon: "Add" }),
  collapse: h(Icon, { icon: "Dash" }),
  search: h(Icon, { icon: "Filter" }),
};
</script>

<template>
  <TransferList :config="{ icons, locale: 'en' }" :data="branches" :item-key="(item) => item.id">
    <template #item="{ item }">{{ item.title }}</template>
  </TransferList>
</template>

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

const birimler: Unit[] = [
  city("ankara", "Ankara", 26, "Birimi"),
  city("diyarbakir", "Diyarbakır", 6, "Birimi"),
  city("izmir", "İzmir", 3, "Birimi"),
  city("istanbul", "İstanbul", 21, "Birimi"),
  city("erzurum", "Erzurum", 8, "Birimi"),
];
</script>

<template>
  <TransferList
    :data="birimler"
    :item-key="(item) => item.id"
    :config="{
      source: {
        title: 'Tüm Birimler',
        searchPlaceholder: 'Birim ara…',
        selectAllLabel: 'Tüm birimleri seç',
        countLabel: (count) => `${count} Birim`,
      },
      target: {
        title: (count) => `Seçilenler (${count})`,
        countLabel: (count) => `${count} Birim`,
        empty: 'Gösterilecek birim yok.',
      },
      locale: 'tr',
    }"
  >
    <template #item="{ item }">{{ item.title }}</template>
  </TransferList>
</template>

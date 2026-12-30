<script setup lang="ts">
import { Chip, TransferList } from "@harjs/vue-ui";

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
    :default-value="['izmir-1', 'izmir-2']"
    :config="{ transferMode: 'flat', counter: false, locale: 'en' }"
  >
    <template #item="{ item, group, selectedCount, totalCount, side, parents }">
      <span v-if="group" style="display: flex; justify-content: space-between; gap: 8px">
        {{ item.title }}
        <Chip size="xs" :color="selectedCount > 0 ? 'blue' : 'gray'" :text="`${selectedCount} of ${totalCount}`" />
      </span>
      <span v-else style="display: flex; flex-direction: column">
        <span>{{ item.title }}</span>
        <span v-if="side === 'target'" style="font-size: 0.75rem; color: var(--color-text-secondary)">
          {{ parents.map((parent) => parent.title).join(" / ") }}
        </span>
      </span>
    </template>
  </TransferList>
</template>

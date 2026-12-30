<script setup lang="ts">
import { ref } from "vue";
import { SegmentedControl, TransferList } from "@harjs/vue-ui";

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

const mode = ref<"tree" | "flat">("flat");
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px; width: 100%">
    <SegmentedControl
      v-model="mode"
      aria-label="Transfer mode"
      :options="[
        { value: 'flat', label: 'Flat' },
        { value: 'tree', label: 'Tree' },
      ]"
    />
    <TransferList
      :data="branches"
      :item-key="(item) => item.id"
      :default-value="['ankara-1', 'ankara-2', 'izmir-1']"
      :config="{ transferMode: mode, locale: 'en' }"
    >
      <template #item="{ item }">{{ item.title }}</template>
    </TransferList>
  </div>
</template>

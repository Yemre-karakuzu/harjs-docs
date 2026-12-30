<script setup lang="ts">
import { h, ref } from "vue";
import { Button, Icon, TreeView } from "@harjs/vue-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const plan = ref<Item[]>([
  {
    id: "launch",
    title: "Launch day",
    subitems: [
      { id: "press", title: "Write the press release" },
      { id: "demo", title: "Record a demo" },
    ],
  },
  { id: "party", title: "Team party", subitems: [{ id: "venue", title: "Book a venue" }] },
]);

const removeFrom = (items: Item[], id: string): Item[] =>
  items
    .filter((item) => item.id !== id)
    .map((item) => (item.subitems ? { ...item, subitems: removeFrom(item.subitems, id) } : item));

const expanded = ref<(string | number)[]>(["launch"]);
let count = 0;

const handleAdd = (id: string) => {
  count += 1;
  const task = { id: `task-${count}`, title: `New task ${count}` };

  plan.value = plan.value.map((item) =>
    item.id === id ? { ...item, subitems: [...(item.subitems ?? []), task] } : item,
  );
  expanded.value = [...new Set([...expanded.value, id])];
};
</script>

<template>
  <TreeView
    v-model:expanded="expanded"
    :data="plan"
    :item-key="(item) => item.id"
    :config="{ title: 'Plan', texts: { groupEmpty: 'No tasks yet.' }, locale: 'en' }"
  >
    <template #item="{ item, group }">
      <span style="flex: 1">{{ item.title }}</span>
      <Button
        v-if="group"
        variant="borderless"
        color="gray"
        size="xs"
        shape="square"
        :icon="{ element: h(Icon, { icon: 'Add' }) }"
        :aria-label="`Add a task to ${item.title}`"
        @click="handleAdd(item.id)"
      />
      <Button
        variant="borderless"
        color="red"
        size="xs"
        shape="square"
        :icon="{ element: h(Icon, { icon: 'Trash' }) }"
        :aria-label="`Delete ${item.title}`"
        @click="plan = removeFrom(plan, item.id)"
      />
    </template>
  </TreeView>
</template>

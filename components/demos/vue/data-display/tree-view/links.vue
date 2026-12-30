<script setup lang="ts">
import { TreeView } from "@harjs/vue-ui";

type Page = { id: string; title: string; href?: string; subitems?: Page[] };

const tasks: Page[] = [
  {
    id: "ask",
    title: "Ask the user something",
    subitems: [
      { id: "input", title: "Input", href: "/docs/vue/components/form/input" },
      { id: "date-picker", title: "Date Picker", href: "/docs/vue/components/form/date-picker" },
      { id: "upload", title: "Upload", href: "/docs/vue/components/form/upload" },
    ],
  },
  {
    id: "tell",
    title: "Tell the user something",
    subitems: [
      { id: "alert", title: "Alert", href: "/docs/vue/components/feedback/alert" },
      { id: "notification", title: "Notification", href: "/docs/vue/components/feedback/notification" },
    ],
  },
];
</script>

<template>
  <TreeView
    :data="tasks"
    :item-key="(item) => item.id"
    default-expanded
    :config="{ title: 'Which component do I need?', locale: 'en' }"
  >
    <template #item="{ item }">
      <a v-if="item.href" :href="item.href" target="_blank" rel="noreferrer" tabindex="-1">{{ item.title }}</a>
      <template v-else>{{ item.title }}</template>
    </template>
  </TreeView>
</template>

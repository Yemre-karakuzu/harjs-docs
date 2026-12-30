<script setup lang="ts">
import { Icon, TreeView } from "@harjs/vue-ui";

type Item = { id: string; title: string; subitems?: Item[] };

const VARIANTS = ["surface", "filled"] as const;

const mailboxes: Item[] = [
  {
    id: "inbox",
    title: "Inbox",
    subitems: [
      { id: "invoices", title: "Invoices" },
      { id: "travel", title: "Travel" },
    ],
  },
  { id: "drafts", title: "Drafts" },
  { id: "sent", title: "Sent" },
];
</script>

<template>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 32px; width: 100%">
    <TreeView
      v-for="variant in VARIANTS"
      :key="variant"
      :variant="variant"
      :data="mailboxes"
      :item-key="(item) => item.id"
      default-expanded
      default-value="invoices"
      :config="{ title: variant, locale: 'en' }"
    >
      <template #item="{ item }">
        <Icon icon="Envelope" />
        {{ item.title }}
      </template>
    </TreeView>
  </div>
</template>

<script setup lang="ts">
import { h } from "vue";
import { Icon, Menu } from "@harjs/vue-ui";

const data = [
  { key: "dashboard", render: "Dashboard", icon: h(Icon, { icon: "Front", size: 16, fill: "currentColor" }) },
  {
    key: "products",
    type: "group" as const,
    render: "Products",
    icon: h(Icon, { icon: "Folder", size: 16, fill: "currentColor" }),
    submenu: [
      {
        key: "electronics",
        type: "group" as const,
        render: "Electronics",
        submenu: [
          { key: "phones", render: "Phones" },
          { key: "laptops", render: "Laptops" },
        ],
      },
      { key: "apparel", render: "Apparel" },
      { key: "quarterly", render: "Quarterly analytics reports" },
    ],
  },
  { key: "divider-1", type: "divider" as const },
  { key: "settings", render: "Settings", icon: h(Icon, { icon: "Filter", size: 16, fill: "currentColor" }) },
];

const FRAME =
  "width: 16.5rem; max-width: 100%; padding: var(--space-8); border: var(--stroke-1) solid var(--color-border-subtle); border-radius: var(--radius-8); background-color: var(--color-background-default)";
</script>

<template>
  <div :style="FRAME"><Menu :data="data" /></div>
</template>

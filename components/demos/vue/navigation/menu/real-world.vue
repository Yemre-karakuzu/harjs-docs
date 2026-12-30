<script setup lang="ts">
import { h } from "vue";
import { Icon, Menu } from "@harjs/vue-ui";

const data = [
  { key: "home", render: "Dashboard", icon: h(Icon, { icon: "Front", size: 16, fill: "currentColor" }) },
  {
    key: "workspace",
    type: "group" as const,
    render: "Workspace",
    icon: h(Icon, { icon: "Folder", size: 16, fill: "currentColor" }),
    submenu: [
      { key: "projects", render: "Projects" },
      { key: "members", render: "Members" },
      { key: "billing", render: "Billing" },
    ],
  },
  { key: "divider-app", type: "divider" as const },
  { key: "settings", render: "Settings", icon: h(Icon, { icon: "Filter", size: 16, fill: "currentColor" }) },
];

const FRAME =
  "width: 16.5rem; max-width: 100%; padding: var(--space-8); border: var(--stroke-1) solid var(--color-border-subtle); border-radius: var(--radius-8); background-color: var(--color-background-default)";
</script>

<template>
  <div :style="FRAME"><Menu :data="data" /></div>
</template>

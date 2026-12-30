<script setup lang="ts">
import { h, onMounted, ref } from "vue";
import { Button, GridSystem, Icon, Menu, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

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

const locked = ref(true);

const applyLock = (next: boolean) => {
  locked.value = next;
  sessionStorage.setItem("is-menu-locked", String(next));
  window.dispatchEvent(new Event("menuLock"));
};

onMounted(() => applyLock(true));
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)">
    <Flex gap="var(--space-8)">
      <Button variant="outlined" color="gray" size="sm" @click="applyLock(true)">Lock</Button>
      <Button variant="outlined" color="gray" size="sm" @click="applyLock(false)">Unlock</Button>
    </Flex>
    <div :style="[FRAME, { width: locked ? '16.5rem' : '3.75rem' }]"><Menu :data="data" /></div>
    <Paragraph size="sm" color="gray-600">
      Locked shows labels and submenus. Unlocked keeps a compact icon rail — the same contract Layout.Sider uses.
    </Paragraph>
  </Flex>
</template>

<script setup lang="ts">
import { h, onMounted } from "vue";
import { Icon, Menu } from "@harjs/vue-ui";

const data = [
  { key: "dashboard", render: "Dashboard", icon: h(Icon, { icon: "Front", size: 16, fill: "currentColor" }) },
  { key: "products", render: "Products", icon: h(Icon, { icon: "Document", size: 16, fill: "currentColor" }) },
  { key: "settings", render: "Settings", icon: h(Icon, { icon: "Filter", size: 16, fill: "currentColor" }) },
];

const FRAME =
  "width: 16.5rem; max-width: 100%; padding: var(--space-8); border: var(--stroke-1) solid var(--color-border-subtle); border-radius: var(--radius-8); background-color: var(--color-background-default)";

onMounted(() => {
  sessionStorage.setItem("selected-menu-item", "products");
  window.dispatchEvent(new Event("selectedMenuItem"));
});
</script>

<template>
  <div :style="FRAME"><Menu :data="data" /></div>
</template>

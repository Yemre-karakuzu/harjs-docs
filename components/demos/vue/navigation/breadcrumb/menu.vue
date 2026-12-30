<script setup lang="ts">
import { Breadcrumb } from "@harjs/vue-ui";

const items = [
  { label: "Home", href: "#home" },
  {
    label: "Projects",
    href: "#projects",
    menu: [
      { label: "Aurora", href: "#aurora" },
      { label: "Northwind", href: "#northwind" },
      { label: "Helios", href: "#helios" },
    ],
  },
  { label: "Settings" },
];
</script>

<template>
  <Breadcrumb :items="items" />
</template>

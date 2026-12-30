<script setup lang="ts">
import { h } from "vue";
import { Breadcrumb, Icon } from "@harjs/vue-ui";

const items = [
  { label: [h(Icon, { icon: "Folder", size: 14 }), "Home"], href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Aurora" },
];
</script>

<template>
  <Breadcrumb :items="items" />
</template>

<script setup lang="ts">
import { h } from "vue";
import { Icon, Tabs } from "@harjs/vue-ui";

const TABS = [
  {
    title: "Members",
    icon: { element: h(Icon, { icon: "UsersThree", size: 16 }) },
    content: "People in this workspace.",
  },
  {
    title: "Projects",
    icon: { element: h(Icon, { icon: "Folder", size: 16 }) },
    content: "Active projects and folders.",
  },
  { title: "Settings", icon: { element: h(Icon, { icon: "Filter", size: 16 }) }, content: "Workspace preferences." },
];
</script>

<template>
  <Tabs name="docs-tabs-icons" :tabs="TABS" />
</template>

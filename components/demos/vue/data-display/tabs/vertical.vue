<script setup lang="ts">
import { h } from "vue";
import { GridSystem, Icon, Tabs } from "@harjs/vue-ui";

const { Flex } = GridSystem;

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
  <Flex width="100%" height="14rem"><Tabs name="docs-tabs-vertical" orientation="vertical" :tabs="TABS" /></Flex>
</template>

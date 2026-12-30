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

const VARIANTS = ["underline", "pill", "segmented", "folder", "minimal"] as const;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-24)" width="100%">
    <Tabs
      v-for="variant in VARIANTS"
      :key="variant"
      :name="`docs-tabs-variant-${variant}`"
      :variant="variant"
      :tabs="TABS"
    />
  </Flex>
</template>

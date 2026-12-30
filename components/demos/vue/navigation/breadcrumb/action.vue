<script setup lang="ts">
import { ref } from "vue";
import { Breadcrumb, GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const activated = ref("none yet");

const items = [
  { label: "Dashboard", onClick: () => (activated.value = "Dashboard") },
  { label: "Projects", onClick: () => (activated.value = "Projects") },
  { label: "Project A", onClick: () => (activated.value = "Project A") },
  { label: "Settings" },
];
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)">
    <Breadcrumb :items="items" />
    <Paragraph size="sm" color="gray-600">Last activated ancestor: {{ activated }}</Paragraph>
  </Flex>
</template>

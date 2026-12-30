<script setup lang="ts">
import { Badge, GridSystem, Icon } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const host = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: "40px",
  height: "40px",
  borderRadius: "var(--radius-8)",
  background: "light-dark(var(--gray-200), var(--gray-800))",
  color: "light-dark(var(--gray-700), var(--gray-300))",
};
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-24)">
    <Badge dot>
      <span :style="host"><Icon icon="Inbox-Fill" :size="18" /></span>
    </Badge>
    <Badge dot><a href="#badge-dot" style="color: var(--blue-600)">Link</a></Badge>
  </Flex>
</template>

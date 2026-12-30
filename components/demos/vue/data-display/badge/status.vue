<script setup lang="ts">
import { Badge, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const items = [
  { status: "success", text: "Success" },
  { status: "danger", text: "Error" },
  { status: "secondary", text: "Default" },
  { status: "information", text: "Processing" },
  { status: "warning", text: "Warning" },
] as const;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)">
    <Badge v-for="item in items" :key="item.status" :status="item.status" :text="item.text" />
  </Flex>
</template>

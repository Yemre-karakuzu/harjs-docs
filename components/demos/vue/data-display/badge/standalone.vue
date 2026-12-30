<script setup lang="ts">
import { Badge, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
    <Badge :count="25" />
    <Badge :count="4" status="warning" />
    <Badge :count="109" status="primary" />
    <Badge :count="25" status="success" />
  </Flex>
</template>

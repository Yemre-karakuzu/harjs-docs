<script setup lang="ts">
import { Avatar, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex align-items="center" gap="var(--space-12)">
    <Avatar name="Ayşe Yılmaz" size="sm" />
    <Avatar name="Ayşe Yılmaz" size="md" />
    <Avatar name="Ayşe Yılmaz" size="lg" />
  </Flex>
</template>

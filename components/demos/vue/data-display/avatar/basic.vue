<script setup lang="ts">
import { Avatar, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex align-items="center" gap="var(--space-12)">
    <Avatar name="Caner Şanlı" />
    <Avatar name="Kaan Çetin" color="primary" />
    <Avatar />
    <Avatar color="primary" />
  </Flex>
</template>

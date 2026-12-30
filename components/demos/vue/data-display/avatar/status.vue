<script setup lang="ts">
import { Avatar, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex align-items="center" gap="var(--space-12)">
    <Avatar name="Deniz Kaya" status="online" size="lg" />
    <Avatar name="Mert Arslan" status="away" size="lg" />
    <Avatar name="Elif Demir" status="busy" size="lg" />
  </Flex>
</template>

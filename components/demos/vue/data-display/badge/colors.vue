<script setup lang="ts">
import { Badge, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const colors = ["pink", "red", "yellow", "orange", "cyan", "green", "blue", "purple", "gray", "teal"] as const;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)">
    <Badge v-for="color in colors" :key="color" :color="color" :text="color" />
  </Flex>
</template>

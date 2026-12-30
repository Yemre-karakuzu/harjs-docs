<script setup lang="ts">
import { Chip, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
    <Chip text="Design" color="blue" />
    <Chip text="API" color="green" variant="filled" />
    <Chip text="Docs" color="orange" variant="surface" />
    <Chip text="Review" color="purple" variant="dashed" />
  </Flex>
</template>

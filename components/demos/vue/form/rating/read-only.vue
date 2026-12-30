<script setup lang="ts">
import { GridSystem, Rating } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)">
    <Rating read-only :model-value="3" :config="{ locale: 'en' }" />
    <Rating read-only :model-value="4.3" :config="{ locale: 'en' }" />
  </Flex>
</template>

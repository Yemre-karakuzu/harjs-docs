<script setup lang="ts">
import { GridSystem, Rating } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const SIZES = ["xs", "sm", "md", "lg"] as const;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)">
    <Rating
      v-for="size in SIZES"
      :key="size"
      :size="size"
      :default-value="3"
      :aria-label="`Size ${size}`"
      :config="{ locale: 'en' }"
    />
  </Flex>
</template>

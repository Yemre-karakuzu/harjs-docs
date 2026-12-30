<script setup lang="ts">
import { Rating } from "@harjs/vue-ui";

const COLORS = [
  "primary",
  "gray",
  "red",
  "orange",
  "yellow",
  "green",
  "teal",
  "cyan",
  "blue",
  "purple",
  "pink",
] as const;
</script>

<template>
  <div
    style="display: grid; grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr)); gap: var(--space-16); width: 100%"
  >
    <Rating
      v-for="color in COLORS"
      :key="color"
      :label="color"
      :color="color"
      :default-value="3"
      :config="{ locale: 'en' }"
    />
  </div>
</template>

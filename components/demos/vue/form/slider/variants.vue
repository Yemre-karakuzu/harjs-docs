<script setup lang="ts">
import { Slider } from "@harjs/vue-ui";

const VARIANTS = ["outlined", "filled"] as const;
</script>

<template>
  <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
    <Slider
      v-for="variant in VARIANTS"
      :key="variant"
      :label="variant"
      :variant="variant"
      :default-value="40"
      :config="{ locale: 'en' }"
    />
  </div>
</template>

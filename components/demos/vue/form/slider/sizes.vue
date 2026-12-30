<script setup lang="ts">
import { Slider } from "@harjs/vue-ui";

const SIZES = ["sm", "md", "lg"] as const;
</script>

<template>
  <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
    <Slider
      v-for="size in SIZES"
      :key="size"
      :label="size"
      :size="size"
      :default-value="40"
      :config="{ locale: 'en' }"
    />
  </div>
</template>

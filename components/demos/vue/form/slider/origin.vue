<script setup lang="ts">
import { Slider } from "@harjs/vue-ui";

const ORIGINS = ["start", "center", "end"] as const;
</script>

<template>
  <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
    <Slider
      v-for="origin in ORIGINS"
      :key="origin"
      :label="origin"
      :default-value="20"
      :config="{ min: -50, max: 50, origin, showValue: true, locale: 'en' }"
    />
  </div>
</template>

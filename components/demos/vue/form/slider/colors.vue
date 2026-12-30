<script setup lang="ts">
import { Slider } from "@harjs/vue-ui";

const COLORS = ["primary", "gray", "red", "orange", "green", "teal", "blue", "purple", "pink"] as const;
</script>

<template>
  <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
    <Slider
      v-for="color in COLORS"
      :key="color"
      :label="color"
      :color="color"
      :default-value="40"
      :config="{ locale: 'en' }"
    />
  </div>
</template>

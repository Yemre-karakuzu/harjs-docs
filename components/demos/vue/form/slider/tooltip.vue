<script setup lang="ts">
import { Slider } from "@harjs/vue-ui";
</script>

<template>
  <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
    <Slider
      label="Volume"
      :default-value="40"
      :config="{ thumb: { tooltip: true }, format: (value) => `${value}%`, locale: 'en' }"
    />
    <Slider multiple label="Range" :default-value="[30, 70]" :config="{ thumb: { tooltip: true }, locale: 'en' }" />
  </div>
</template>

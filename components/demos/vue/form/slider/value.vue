<script setup lang="ts">
import { Slider } from "@harjs/vue-ui";
</script>

<template>
  <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
    <Slider label="Volume" :default-value="40" :config="{ showValue: true, locale: 'en' }" />
    <Slider
      label="Zoom"
      :default-value="1.5"
      :config="{
        min: 0.5,
        max: 3,
        step: 0.1,
        showValue: true,
        format: (value) => `${value.toFixed(1)}×`,
        locale: 'en',
      }"
    />
  </div>
</template>

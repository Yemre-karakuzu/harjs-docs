<script setup lang="ts">
import { Slider } from "@harjs/vue-ui";
</script>

<template>
  <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
    <Slider label="Step 10" :default-value="50" :config="{ step: 10, showValue: true, locale: 'en' }" />
    <Slider
      label="Step 0.01"
      :default-value="0.25"
      :config="{ max: 1, step: 0.01, largeStep: 0.1, showValue: true, locale: 'en' }"
    />
  </div>
</template>

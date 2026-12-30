<script setup lang="ts">
import { Slider } from "@harjs/vue-ui";
</script>

<template>
  <div style="width: 100%; max-width: 400px">
    <Slider
      multiple
      label="Price"
      :default-value="[200, 600]"
      :config="{ max: 1000, step: 10, showValue: true, format: (value) => `$${value}`, locale: 'en' }"
    />
  </div>
</template>

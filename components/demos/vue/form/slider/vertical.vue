<script setup lang="ts">
import { Slider } from "@harjs/vue-ui";
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 48px">
    <Slider orientation="vertical" aria-label="Volume" :default-value="40" :config="{ locale: 'en' }" />
    <Slider
      orientation="vertical"
      multiple
      label="Range"
      :default-value="[20, 70]"
      :config="{ showValue: true, locale: 'en' }"
    />
    <Slider
      orientation="vertical"
      aria-label="Fuel"
      :default-value="50"
      :config="{
        marks: [
          { value: 0, label: '0%' },
          { value: 50, label: '50%' },
          { value: 100, label: '100%' },
        ],
        locale: 'en',
      }"
    />
  </div>
</template>

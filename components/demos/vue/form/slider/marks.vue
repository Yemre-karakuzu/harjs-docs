<script setup lang="ts">
import { Slider } from "@harjs/vue-ui";
</script>

<template>
  <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
    <Slider aria-label="Without labels" :default-value="40" :config="{ marks: [0, 25, 50, 75, 100], locale: 'en' }" />
    <Slider
      label="Progress"
      :default-value="40"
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

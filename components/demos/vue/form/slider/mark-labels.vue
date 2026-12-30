<script setup lang="ts">
import { Slider } from "@harjs/vue-ui";

const LEVELS = ["Low", "Medium", "High"];
</script>

<template>
  <div style="width: 100%; max-width: 400px">
    <Slider
      label="Quality"
      :default-value="1"
      :config="{
        max: LEVELS.length - 1,
        marks: LEVELS.map((level, value) => ({ value, label: level })),
        format: (value) => LEVELS[value],
        showValue: true,
        locale: 'en',
      }"
    />
  </div>
</template>

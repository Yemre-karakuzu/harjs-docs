<script setup lang="ts">
import { h } from "vue";
import { Icon, Slider } from "@harjs/vue-ui";
</script>

<template>
  <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
    <Slider
      label="Speed"
      size="lg"
      :default-value="40"
      :config="{ thumb: { icon: h(Icon, { icon: 'GripVertical', size: 16 }) }, locale: 'en' }"
    />
    <Slider
      multiple
      label="Working hours"
      size="lg"
      variant="filled"
      color="teal"
      :default-value="[9, 18]"
      :config="{
        max: 24,
        showValue: true,
        format: (hour) => `${hour}:00`,
        thumb: { icon: (index) => h(Icon, { icon: index === 0 ? 'Clock' : 'Check', size: 16 }) },
        locale: 'en',
      }"
    />
  </div>
</template>

<script setup lang="ts">
import { Slider } from "@harjs/vue-ui";
</script>

<template>
  <div style="width: 100%; max-width: 400px">
    <Slider
      multiple
      label="Age"
      :default-value="[40, 60]"
      :config="{ showValue: true, thumb: { minSteps: 10 }, locale: 'en' }"
    />
  </div>
</template>

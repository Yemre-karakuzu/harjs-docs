<script setup lang="ts">
import { Slider } from "@harjs/vue-ui";

const COLLISIONS = ["none", "push", "swap"] as const;
</script>

<template>
  <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
    <Slider
      v-for="collision in COLLISIONS"
      :key="collision"
      multiple
      :label="collision"
      :default-value="[30, 60]"
      :config="{ showValue: true, thumb: { collision }, locale: 'en' }"
    />
  </div>
</template>

<script setup lang="ts">
import { Slider } from "@harjs/vue-ui";
</script>

<template>
  <div style="width: 100%; max-width: 400px">
    <Slider aria-label="Volume" :default-value="40" :config="{ locale: 'en' }" />
  </div>
</template>

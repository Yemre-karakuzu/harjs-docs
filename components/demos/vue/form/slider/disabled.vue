<script setup lang="ts">
import { Slider } from "@harjs/vue-ui";
</script>

<template>
  <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
    <Slider label="Disabled" disabled :default-value="40" :config="{ showValue: true, locale: 'en' }" />
    <Slider label="Read only" read-only :default-value="60" :config="{ showValue: true, locale: 'en' }" />
  </div>
</template>

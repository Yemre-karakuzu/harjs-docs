<script setup lang="ts">
import { Slider } from "@harjs/vue-ui";
</script>

<template>
  <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
    <Slider label="contain" :config="{ thumb: { alignment: 'contain' }, locale: 'en' }" />
    <Slider label="center" :config="{ thumb: { alignment: 'center' }, locale: 'en' }" />
  </div>
</template>

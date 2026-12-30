<script setup lang="ts">
import { ref } from "vue";
import { Slider } from "@harjs/vue-ui";

const value = ref(50);
const saved = ref(50);
</script>

<template>
  <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
    <Slider v-model="value" label="Brightness" :config="{ locale: 'en' }" @change-end="saved = $event as number" />
    <span>v-model: {{ value }} · change-end: {{ saved }}</span>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { Slider } from "@harjs/vue-ui";

const seats = ref(2);
</script>

<template>
  <!-- Doğrulama metni açılıp kapanırken slider yerinde kalsın: alan önceden ayrılır -->
  <div style="width: 100%; max-width: 400px; min-height: var(--space-80)">
    <Slider
      v-model="seats"
      label="Seats"
      :validation="seats < 5 ? { text: 'Choose at least 5 seats' } : undefined"
      :config="{ max: 20, showValue: true, locale: 'en' }"
    />
  </div>
</template>

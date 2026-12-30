<script setup lang="ts">
import { ref } from "vue";
import { Switch } from "@harjs/vue-ui";

const checked = ref(false);
</script>

<template>
  <!-- Doğrulama metni açılıp kapanırken kontrol yerinde kalsın: alan önceden ayrılır -->
  <div style="min-height: var(--space-40)">
    <Switch
      v-model="checked"
      label="Enable two-factor authentication"
      :validation="!checked ? { text: 'This field is required' } : undefined"
    />
  </div>
</template>

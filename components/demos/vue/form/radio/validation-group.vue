<script setup lang="ts">
import { ref } from "vue";
import { Radio } from "@harjs/vue-ui";

const plan = ref("");
</script>

<template>
  <!-- Doğrulama metni açılıp kapanırken kontrol yerinde kalsın: alan önceden ayrılır -->
  <div style="min-height: var(--size-160)">
    <Radio.Group v-model="plan" title="Plan" :validation="plan ? undefined : { text: 'Select an option' }">
      <Radio label="Starter" value="starter" />
      <Radio label="Pro" value="pro" />
      <Radio label="Enterprise" value="enterprise" />
    </Radio.Group>
  </div>
</template>
